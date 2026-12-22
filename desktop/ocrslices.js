/* aGoldenCapture: a second look at text Windows' reader skipped (owner 12-20: "it missed another censor").
 * Windows drops a long run with no spaces, like a whole folder path ("C:\Users\<name>\Downloads\…"), even when it reads
 * the rest of the line ("Skeleton made at NAME\"), at any size and either way round. Cut into short pieces it reads it.
 * So: on each line it read, the parts with text-like marks that no read word covers are read again, in short
 * overlapping pieces (8 and 12 times the letters' height wide), normal and turned (light text on dark), bigger.
 *   reread(img, turned, words, read) -> the extra words, in the picture's pixels
 *   read(nativeImage) -> Promise<[{t, l, x, y, w, h}]> (Windows' reader, as for the whole picture) */
"use strict";
const MAX = 300;                     // pieces at most (each read twice: about 4 s), so a busy screen still finishes in time

function bands(words) {
  // the lines read (every size and pass), merged where they're the same line on screen
  const by = new Map(); for (const w of words) { if (!by.has(w.l)) by.set(w.l, []); by.get(w.l).push(w); }
  const list = [...by.values()].map((ws) => { const hs = ws.map((w) => w.h).sort((a, b) => a - b);
    return { y1: Math.min(...ws.map((w) => w.y)), y2: Math.max(...ws.map((w) => w.y + w.h)), h: hs[hs.length >> 1] }; })
    .filter((b) => b.h >= 6 && b.h <= 80).sort((a, b) => a.y1 - b.y1);
  const out = [];
  for (const b of list) {
    const o = out.find((c) => Math.min(c.y2, b.y2) - Math.max(c.y1, b.y1) > 0.5 * Math.min(c.y2 - c.y1, b.y2 - b.y1));
    if (o) { o.y1 = Math.min(o.y1, b.y1); o.y2 = Math.max(o.y2, b.y2); o.h = Math.min(o.h, b.h); } else out.push(Object.assign({}, b));
  }
  return out;
}

async function reread(img, turned, words, read) {
  const S = img.getSize(), W = S.width, H = S.height; if (!words.length || W * H > 16e6) return [];
  const bm = img.toBitmap(), lum = (x, y) => { const i = (y * W + x) * 4; return (bm[i] * 29 + bm[i + 1] * 150 + bm[i + 2] * 77) >> 8; };
  const lines = [];
  for (const b of bands(words)) {
    const y1 = Math.max(0, Math.floor(b.y1)), y2 = Math.min(H - 1, Math.ceil(b.y2)), h = b.h;
    // columns with sharp light/dark changes on this line
    const ink = new Uint8Array(W);
    for (let y = y1; y < y2; y++) for (let x = 0; x < W - 1; x++) { const a = lum(x, y); if (Math.abs(a - lum(x + 1, y)) > 60 || Math.abs(a - lum(x, y + 1)) > 60) ink[x] = 1; }
    // what was read on it is left alone
    for (const w of words) { const cy = w.y + w.h / 2; if (cy < y1 || cy > y2) continue;
      ink.fill(0, Math.max(0, Math.floor(w.x - h * 0.3)), Math.min(W, Math.ceil(w.x + w.w + h * 0.3))); }
    // runs of what's left (letters and the spaces between them), at least two letters wide
    let s = -1, last = -1, miss = null;
    const end = () => { if (s >= 0 && last - s + 1 >= h * 1.5) (miss = miss || []).push([s, last]); s = -1; };
    for (let x = 0; x < W; x++) { if (!ink[x]) continue; if (s >= 0 && x - last > h * 1.5) end(); if (s < 0) s = x; last = x; }
    end();
    if (!miss) continue;
    // read again from the first skipped part to the last, not only the gaps: Windows reads scraps of a path ("C:",
    // "\\Downtoads\\") and then nothing of the piece between them, so the pieces run over those too, at two widths
    const a = Math.max(0, miss[0][0] - h * 2), z = Math.min(W, miss[miss.length - 1][1] + 1 + h * 2), list = [];
    for (const span of [8 * h, 12 * h]) for (let x = a; ; x += 3 * h) { const r = Math.min(z, x + span);
      list.push({ x: Math.floor(x), y: Math.max(0, Math.floor(y1 - h * 0.45)), r: Math.ceil(r), b: Math.min(H, Math.ceil(y2 + h * 0.45)), h }); if (r >= z) break; }
    lines.push({ skipped: miss.reduce((t, [p, q]) => t + q - p + 1, 0) / h, list });
  }
  // the lines with the most skipped first, so the limit never leaves out a long path for a busy screen's scraps
  const pieces = lines.sort((p, q) => q.skipped - p.skipped).flatMap((L) => L.list);
  const out = [];
  for (const [n, p] of pieces.slice(0, MAX).entries()) {
    const k = Math.max(2, Math.min(4, Math.round(42 / p.h))), w = p.r - p.x, hh = p.b - p.y; if (w < 4 || hh < 4) continue;
    for (const [m, pic] of [img, turned].entries()) {
      const big = pic.crop({ x: p.x, y: p.y, width: w, height: hh }).resize({ width: w * k, height: hh * k, quality: "best" });
      let got = null; try { got = await read(big); } catch {} if (!got) continue;
      // a word cut by the piece's edge is made a little longer that way, so its blur never leaves the cut letter showing
      for (const o of got) { let x = p.x + o.x / k, r = x + o.w / k;
        if (p.x > 0 && o.x < p.h * k * 0.6) x -= p.h * 1.2; if (p.r < W && o.x + o.w > (p.r - p.x - p.h * 0.6) * k) r += p.h * 1.2;
        out.push({ t: o.t, l: "r" + n + ":" + m + ":" + o.l, x, y: p.y + o.y / k, w: r - x, h: o.h / k }); }
    }
  }
  return out;
}
module.exports = { reread };
