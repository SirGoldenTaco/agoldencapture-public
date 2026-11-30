/*
 * aGoldenCapture: recordings made into GIFs, and the video / GIF editor (trim, parts, crop, size, speed, reverse, sound,
 * MP4 or GIF). Used by desktop/media-engine.js with the tools found on this computer:
 *   const media = require("./media-core")({ T, U, where, unknown, gone });
 *     T: { ffmpeg, gifski }: functions giving each program's path (or "")
 *     U: { lastLines }
 *     where: the end of "ffmpeg isn't …" when it's missing
 *   media.prepareJob(body, h)   h: { upload(id) -> {file, name} }
 *   media.runJob(job, api)      api: { dir, msg(text), pct(n), run(file, args, opts) } -> { file, name, mime }
 */
'use strict';
const fs = require('fs');
const path = require('path');

module.exports = function mediaCore(env) {
const T = env.T, U = env.U;
async function makeGif(j, api) {
  const { src, name, fps, width } = j.data;
  const ffmpeg = T.ffmpeg();
  if (!ffmpeg) throw new Error('ffmpeg isn\'t ' + env.where + '.');
  const out = path.join(api.dir, 'out.gif');
  const scale = width ? `,scale=${width}:-2:flags=lanczos` : '';
  const gifski = T.gifski();
  if (gifski) {
    api.msg('Reading the frames…');
    const fd = path.join(api.dir, 'f'); fs.mkdirSync(fd);
    let r = await api.run(ffmpeg, ['-y', '-i', src, '-vf', `fps=${fps}${scale}`, '-frames:v', '2400', path.join(fd, 'f%05d.png')], { timeout: 10 * 60 * 1000 });
    const frames = fs.readdirSync(fd).filter((n) => n.endsWith('.png')).sort();
    if (!frames.length) throw new Error('Couldn\'t read that recording.');
    api.pct(40); api.msg('Making the GIF…');
    r = await api.run(gifski, ['--fps', String(fps), '--quality', '88', '-o', out, ...frames.map((f) => path.join(fd, f))], { timeout: 20 * 60 * 1000,
      onLine: (l) => { const m = /(\d+)\s*\/\s*(\d+)/.exec(l); if (m) api.pct(40 + (55 * +m[1]) / Math.max(1, +m[2])); } });
    if (!fs.existsSync(out)) throw new Error('The GIF couldn\'t be made.' + U.lastLines(r.err, 2));
  } else {
    api.msg('Making the GIF…');
    const r = await api.run(ffmpeg, ['-y', '-i', src, '-vf', `fps=${fps}${scale},split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=sierra2_4a`, out], { timeout: 20 * 60 * 1000 });
    if (!fs.existsSync(out)) throw new Error('The GIF couldn\'t be made. ' + U.lastLines(r.err, 2));
  }
  return { file: out, name: String(name || 'recording').replace(/\.[a-z0-9]+$/i, '') + '.gif', mime: 'image/gif' };
}

/* ---- video / GIF editor: trim, crop, resize, speed, sound, format */
const num = (v, lo, hi, d) => { const n = Number(v); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : d; };
function atempo(speed) {            // ffmpeg's atempo takes 0.5..2 per step
  const out = []; let s = speed;
  while (s > 2) { out.push('atempo=2'); s /= 2; }
  while (s < 0.5) { out.push('atempo=0.5'); s /= 0.5; }
  out.push('atempo=' + s.toFixed(4)); return out.join(',');
}
async function editMedia(j, api) {
  const d = j.data, ffmpeg = T.ffmpeg();
  if (!ffmpeg) throw new Error('ffmpeg isn\'t ' + env.where + '.');
  const vf = [];
  if (d.crop) vf.push(`crop=${d.crop.w}:${d.crop.h}:${d.crop.x}:${d.crop.y}`);
  if (d.width) vf.push(`scale=${d.width}:-2:flags=lanczos`);
  if (d.speed !== 1) vf.push(`setpts=PTS/${d.speed}`);
  if (d.reverse) vf.push('reverse');
  const parts = d.parts && d.parts.length > 1 ? d.parts : null;
  const inArgs = ['-y'];
  if (!parts && d.from > 0) inArgs.push('-ss', String(d.from));
  if (!parts && d.to > 0) inArgs.push('-to', String(d.to));
  inArgs.push('-i', d.src);
  /* parts: each one cut out of the clip, then all of them joined in order; the rest of the edit (crop, size, speed,
     reverse, fps) runs on the joined clip. tail = the filters after the join, sound = with the audio track. */
  const graph = (tail, sound, atail) => {
    const g = [], ins = [];
    parts.forEach((p, i) => {
      g.push(`[0:v]trim=start=${p.from}:end=${p.to},setpts=PTS-STARTPTS[v${i}]`); ins.push(`[v${i}]`);
      if (sound) { g.push(`[0:a]atrim=start=${p.from}:end=${p.to},asetpts=PTS-STARTPTS[a${i}]`); ins.push(`[a${i}]`); }
    });
    g.push(`${ins.join('')}concat=n=${parts.length}:v=1:a=${sound ? 1 : 0}[vc]${sound ? '[ac]' : ''}`);
    g.push(`[vc]${tail || 'null'}[vo]`);
    if (sound) g.push(`[ac]${atail || 'anull'}[ao]`);
    return ['-filter_complex', g.join(';'), '-map', '[vo]'].concat(sound ? ['-map', '[ao]'] : []);
  };
  const base = String(d.name || 'clip').replace(/\.[a-z0-9]+$/i, '') + '-edited';
  const durGuess = Math.max(1, (parts ? parts.reduce((s, p) => s + p.to - p.from, 0) : (d.to || 0) - (d.from || 0)) / d.speed);
  const onLine = (l) => { const m = /time=(\d+):(\d+):([\d.]+)/.exec(l); if (m) api.pct(Math.min(95, ((+m[1] * 3600 + +m[2] * 60 + +m[3]) / durGuess) * 90)); };
  let out;
  if (d.format === 'mp4') {
    out = path.join(api.dir, 'out.mp4');
    const af = [];
    if (d.speed !== 1) af.push(atempo(d.speed));
    if (d.reverse) af.push('areverse');
    const args = (sound) => inArgs.concat(parts ? graph(vf.join(','), sound, af.join(',')) : vf.length ? ['-vf', vf.join(',')] : [], d.fps ? ['-r', String(d.fps)] : [],
      ['-c:v', 'libx264', '-preset', 'medium', '-crf', String(d.crf), '-pix_fmt', 'yuv420p', '-movflags', '+faststart'],
      sound ? ['-c:a', 'aac', '-b:a', '160k'].concat(af.length && !parts ? ['-af', af.join(',')] : []) : ['-an'], [out]);
    api.msg('Making the video…');
    let r = await api.run(ffmpeg, args(!d.mute), { timeout: 60 * 60 * 1000, onLine });
    if (!fs.existsSync(out) && !d.mute) r = await api.run(ffmpeg, args(false), { timeout: 60 * 60 * 1000, onLine });     // a clip with no sound track
    if (!fs.existsSync(out)) throw new Error('The video couldn\'t be made. ' + U.lastLines(r.err, 2));
  } else {
    out = path.join(api.dir, 'out.gif');
    const fps = d.fps || 20, chain = vf.concat([`fps=${fps}`]).join(',');
    const gifski = T.gifski();
    if (gifski) {
      api.msg('Reading the frames…');
      const fd = path.join(api.dir, 'f'); fs.mkdirSync(fd);
      await api.run(ffmpeg, inArgs.concat(parts ? graph(chain, false) : ['-vf', chain], ['-frames:v', '3000', path.join(fd, 'f%05d.png')]), { timeout: 20 * 60 * 1000, onLine: (l) => { onLine(l); } });
      const frames = fs.readdirSync(fd).filter((n) => n.endsWith('.png')).sort();
      if (!frames.length) throw new Error('Couldn\'t read that clip.');
      api.pct(45); api.msg('Making the GIF…');
      const r = await api.run(gifski, ['--fps', String(fps), '--quality', String(d.gifQuality), '-o', out, ...frames.map((f) => path.join(fd, f))], { timeout: 30 * 60 * 1000,
        onLine: (l) => { const m = /(\d+)\s*\/\s*(\d+)/.exec(l); if (m) api.pct(45 + (50 * +m[1]) / Math.max(1, +m[2])); } });
      if (!fs.existsSync(out)) throw new Error('The GIF couldn\'t be made.' + U.lastLines(r.err, 2));
    } else {
      api.msg('Making the GIF…');
      const pal = chain + ',split[pa][pb];[pa]palettegen=stats_mode=diff[pp];[pb][pp]paletteuse=dither=sierra2_4a';
      const r = await api.run(ffmpeg, inArgs.concat(parts ? graph(pal, false) : ['-vf', pal], [out]), { timeout: 30 * 60 * 1000, onLine });
      if (!fs.existsSync(out)) throw new Error('The GIF couldn\'t be made. ' + U.lastLines(r.err, 2));
    }
  }
  return { file: out, name: base + (d.format === 'mp4' ? '.mp4' : '.gif'), mime: d.format === 'mp4' ? 'video/mp4' : 'image/gif' };
}

/* ---- what each job needs, checked */
function prepareJob(b, h) {
  if (b.type !== 'gif' && b.type !== 'edit') throw new Error(env.unknown || "That request isn't known.");
  const u = h.upload(b.upload);
  if (!u) throw new Error(env.gone || 'That recording is gone. Record it again.');
  if (b.type === 'edit') {
    const c = b.crop && typeof b.crop === 'object' ? { x: Math.max(0, Math.floor(+b.crop.x || 0)), y: Math.max(0, Math.floor(+b.crop.y || 0)), w: Math.floor(+b.crop.w || 0) & ~1, h: Math.floor(+b.crop.h || 0) & ~1 } : null;
    const from = num(b.from, 0, 36000, 0), to = num(b.to, 0, 36000, 0);
    return { type: 'edit', label: 'Edit of ' + u.name, data: {
      src: u.file, name: b.name || u.name, format: b.format === 'gif' ? 'gif' : 'mp4',
      from, to: to > from ? to : 0,
      parts: (Array.isArray(b.parts) ? b.parts : []).slice(0, 50).map((p) => ({ from: num(p && p.from, 0, 36000, 0), to: num(p && p.to, 0, 36000, 0) }))
        .filter((p) => p.to - p.from >= 0.05).map((p) => ({ from: +p.from.toFixed(3), to: +p.to.toFixed(3) })), crop: c && c.w >= 16 && c.h >= 16 ? c : null,
      width: Math.max(0, Math.min(3840, Math.floor(Number(b.width) || 0) & ~1)), speed: num(b.speed, 0.25, 4, 1), reverse: !!b.reverse, mute: !!b.mute,
      fps: Math.floor(num(b.fps, 0, 60, 0)), crf: Math.floor(num(b.crf, 14, 35, 22)), gifQuality: Math.floor(num(b.gifQuality, 30, 100, 88)),
    } };
  }
  return { type: 'gif', label: 'GIF from ' + u.name, data: { src: u.file, name: b.name || u.name, fps: Math.max(5, Math.min(50, Number(b.fps) || 20)), width: Math.max(0, Math.min(1920, Math.floor(Number(b.width) || 0) & ~1)) } };
}
const runJob = (j, api) => (j.type === 'edit' ? editMedia(j, api) : makeGif(j, api));
return { prepareJob, runJob };
};
