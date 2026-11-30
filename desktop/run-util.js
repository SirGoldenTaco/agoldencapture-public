/*
 * aGoldenCapture: running the tools (ffmpeg, gifski) on this computer.
 * Running a program, finding one, the last lines of what it printed.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const WIN = process.platform === 'win32';

const lastLines = (s, n) => String(s || '').trim().split(/\r?\n/).filter(Boolean).slice(-(n || 1)).join('\n');
/* ------------------------------------------------------------------ running programs */
/** Kills a program and everything it started (LibreOffice and yt-dlp start helpers). */
function killTree(child) {
  if (!child || child.exitCode !== null) return;
  try {
    if (WIN) spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], { windowsHide: true, stdio: 'ignore' });
    else child.kill('SIGKILL');
  } catch (e) {}
}
/**
 * Runs a program. opts: {cwd, timeout(ms), onLine(line, which), job, stdin, pipeTo:{file,args}}.
 * Resolves {ok, code, out, err} (never rejects). With pipeTo, the first program's output feeds the second's input.
 */
function run(file, args, opts) {
  opts = opts || {};
  return new Promise((resolve) => {
    let out = '', err = '', done = false, timer = null;
    const env = Object.assign({}, process.env, { PYTHONIOENCODING: 'utf-8', PYTHONUTF8: '1' }, opts.env || {});
    let a, b;
    try {
      a = spawn(file, args, { cwd: opts.cwd, windowsHide: true, env });
      if (opts.pipeTo) b = spawn(opts.pipeTo.file, opts.pipeTo.args, { cwd: opts.cwd, windowsHide: true, env });
    } catch (e) { return resolve({ ok: false, code: -1, out: '', err: e.message }); }
    const procs = [a, b].filter(Boolean);
    if (opts.job) for (const p of procs) opts.job.procs.add(p);
    const finish = (r) => {
      if (done) return; done = true; clearTimeout(timer);
      if (opts.job) for (const p of procs) opts.job.procs.delete(p);
      resolve(r);
    };
    const lineReader = (which) => {
      let buf = '';
      return (d) => {
        const s = d.toString('utf8');
        if (which === 'err') err = (err + s).slice(-20000); else if (!b) out = (out + s).slice(-200000);
        if (!opts.onLine) return;
        buf += s;
        const parts = buf.split(/\r\n|\r|\n/); buf = parts.pop();
        for (const l of parts) if (l) { try { opts.onLine(l, which); } catch (e) {} }
      };
    };
    if (b) {
      a.stdout.pipe(b.stdin);
      b.stdin.on('error', () => {}); a.stdout.on('error', () => {});
      a.stderr.on('data', lineReader('err'));
      b.stderr.on('data', lineReader('err2'));
      b.stdout.on('data', lineReader('out'));
    } else {
      a.stdout.on('data', lineReader('out'));
      a.stderr.on('data', lineReader('err'));
    }
    if (opts.stdin != null) { a.stdin.on('error', () => {}); a.stdin.end(opts.stdin); }
    let left = procs.length, codes = [];
    for (const p of procs) {
      p.on('error', (e) => { err += '\n' + e.message; codes.push(-1); if (--left === 0) finish({ ok: false, code: -1, out, err }); });
      p.on('close', (code) => { codes.push(code); if (--left === 0) finish({ ok: codes.every((c) => c === 0), code: codes.find((c) => c !== 0) || 0, out, err }); });
    }
    if (opts.timeout) timer = setTimeout(() => { err += '\nTook too long, stopped.'; procs.forEach(killTree); }, opts.timeout);
  });
}

/** Finds a program: an override, the bin folder, a list of usual install places (globs on one level), then PATH. */
function finder(binDir) {
  const cache = {};
  return function find(name, places) {
    if (cache[name] && fs.existsSync(cache[name])) return cache[name];
    const env = process.env[name.toUpperCase().replace(/[^A-Z0-9]/g, '') + '_PATH'];
    const list = [env, path.join(binDir, WIN ? name + '.exe' : name)].concat(places || []);
    for (const p of list) {
      if (!p) continue;
      if (p.includes('*')) {
        const dir = p.slice(0, p.indexOf('*')).replace(/[\\/][^\\/]*$/, '');
        const rest = p.slice(dir.length + 1);
        const [pat, ...tail] = rest.split(/[\\/]/);
        const re = new RegExp('^' + pat.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$', 'i');
        let hits = [];
        try { hits = fs.readdirSync(dir).filter((n) => re.test(n)).sort().reverse(); } catch (e) {}
        for (const h of hits) { const f = path.join(dir, h, ...tail); if (fs.existsSync(f)) return (cache[name] = f); }
      } else if (fs.existsSync(p)) return (cache[name] = p);
    }
    for (const d of String(process.env.PATH || '').split(path.delimiter)) {
      if (!d) continue;
      const f = path.join(d, WIN ? name + '.exe' : name);
      if (fs.existsSync(f)) return (cache[name] = f);
    }
    return null;
  };
}


module.exports = { run, finder, lastLines, killTree };
