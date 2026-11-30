/* Joins screenshots of a page that was scrolled between them into one tall picture.
 * Each frame is a BGRA bitmap of the same size (what Electron's nativeImage.toBitmap() gives).
 * Rows are compared by a fingerprint of their pixels; a bar that stays put at the top or bottom (a sticky header,
 * a footer) is found by comparing the same rows of two frames, and is only kept once. */
function rowHashes(buf, w, h, skipRight) {
  const out = new Uint32Array(h), end = Math.max(8, w - skipRight) * 4;
  for (let y = 0; y < h; y++) {
    let a = 2166136261 >>> 0; const o = y * w * 4;
    for (let x = 8; x < end; x += 12) { a = Math.imul(a ^ buf[o + x], 16777619); a = Math.imul(a ^ buf[o + x + 1], 16777619); a = Math.imul(a ^ buf[o + x + 2], 16777619); }
    out[y] = a >>> 0;
  }
  return out;
}
/** How far (in rows) frame b is scrolled past frame a: 0 = nothing moved, -1 = no match found. Also the fixed bars. */
function offset(a, b, h) {
  let top = 0; while (top < h && a[top] === b[top]) top++;
  if (top === h) return { shift: 0, top: 0, bottom: 0 };
  let bottom = 0; while (bottom < h - top && a[h - 1 - bottom] === b[h - 1 - bottom]) bottom++;
  const lo = top, hi = h - bottom, span = hi - lo;
  if (span < 24) return { shift: -1, top, bottom };
  let best = -1, bestScore = 0;
  for (let s = 1; s <= span - 16; s++) {
    const n = span - s; let same = 0, bail = Math.ceil(n * 0.12);
    for (let y = 0; y < n; y++) { if (a[lo + s + y] === b[lo + y]) same++; else if (--bail < 0) break; }
    const score = same / n;
    if (score >= 0.88 && score > bestScore + 0.02) { best = s; bestScore = score; if (score > 0.985) break; }      // the smallest shift that fits wins
  }
  return { shift: best, top, bottom };
}
class Stitcher {
  constructor(w, h, maxRows) { this.w = w; this.h = h; this.max = maxRows || 30000; this.parts = []; this.rows = 0; this.prev = null; this.prevBuf = null; this.bottom = 0; this.skip = Math.min(40, Math.round(w * 0.04)); }
  /** -> "first" | "added" | "same" (nothing moved) | "lost" (couldn't line it up) | "full" */
  add(buf) {
    const { w, h } = this, hs = rowHashes(buf, w, h, this.skip);
    if (!this.prev) { this.prev = hs; this.prevBuf = buf; this.first = buf; return "first"; }
    const o = offset(this.prev, hs, h);
    if (o.shift === 0) return "same";
    if (o.shift < 0) return "lost";
    if (!this.parts.length) { this.bottom = o.bottom; this.parts.push(this.first.subarray(0, (h - o.bottom) * w * 4)); this.rows = h - o.bottom; }
    const bottom = Math.min(o.bottom, this.bottom); this.bottom = bottom;
    // the new rows are the last "shift" rows above the fixed bottom bar
    const from = h - this.bottomUsed(o) - o.shift, to = h - this.bottomUsed(o);
    this.parts.push(buf.subarray(from * w * 4, to * w * 4)); this.rows += o.shift;
    this.prev = hs; this.prevBuf = buf;
    return this.rows >= this.max ? "full" : "added";
  }
  bottomUsed(o) { return Math.max(this.bottom, Math.min(o.bottom, this.bottom)); }
  /** -> { buffer, width, height } or null when only one frame was taken */
  result() {
    if (!this.parts.length) return this.first ? { buffer: Buffer.from(this.first), width: this.w, height: this.h } : null;
    const { w, h } = this, foot = this.bottom, total = this.rows + foot, out = Buffer.alloc(total * w * 4);
    let at = 0; for (const p of this.parts) { out.set(p, at); at += p.length; }
    if (foot) out.set(this.prevBuf.subarray((h - foot) * w * 4, h * w * 4), at);
    return { buffer: out, width: w, height: total };
  }
}
module.exports = { Stitcher, rowHashes, offset };
