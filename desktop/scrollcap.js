/* Scrolling capture (queue Q082, mock-up A picked 12-18): the area is scrolled with the mouse wheel and each new view is
 * joined under the last one into one tall picture. This file only joins pictures and runs the loop; main.js gives it
 * the way to take a picture of the area (grab) and to turn the wheel (turn). Nothing here sends keys or clicks.
 *
 * How two views are joined: a column that is exactly the same in both views (a side bar that stays, plain background)
 * says nothing about the scrolling, so it is left out of the comparison. Rows at the top or bottom that stay where
 * they are (a header, a chat's message box) are kept once: the header from the first view, the bottom bar from the last.
 * Between them, the new view is slid up row by row until it lines up with the old one; the rows that came in at the
 * bottom are added. Each row is compared in 8 pieces, so something that changes by itself (a spinner, a blinking
 * cursor) spoils one piece, not the whole row. Plain pieces (all one colour) line up anywhere, so they don't count. */
"use strict";

// a frame: { w, h, px: Uint32Array of w*h pixels } (the colour order doesn't matter: pixels are only compared and copied)
function frameOf(w, h, bytes) {
  const px = new Uint32Array(w * h);
  new Uint8Array(px.buffer).set(bytes.subarray ? bytes.subarray(0, w * h * 4) : bytes);
  return { w, h, px };
}

// the columns worth comparing: those that differ somewhere between the two views, leaving out the ones that hardly
// change from top to bottom (a scroll bar: its thumb moves on its own, not with the page)
function liveColumns(a, b) {
  const { w, h } = a, live = new Uint8Array(w), turns = new Uint16Array(w), moved = new Uint8Array(h);
  for (let y = 0; y < h; y++) {
    const o = y * w;
    for (let x = 0; x < w; x++) if (a.px[o + x] !== b.px[o + x]) { live[x] = 1; moved[y] = 1; }
  }
  // changes down a column are counted only where the rows moved (a header or a message box that stays doesn't count)
  for (let y = 1; y < h; y++) {
    if (!moved[y] || !moved[y - 1]) continue;
    const o = y * w;
    for (let x = 0; x < w; x++) if (live[x] && turns[x] < 60000 && b.px[o + x] !== b.px[o - w + x]) turns[x]++;
  }
  const cols = []; let any = false, edge = true;
  for (let x = 0; x < w; x++) if (live[x]) { any = true; if (x >= 48 && x < w - 48) edge = false; if (turns[x] > 6) cols.push(x); }
  // nothing detailed changed (one line of text coming in, a plain block): any column that changed away from the sides
  if (!cols.length && !edge) for (let x = 48; x < w - 48; x++) if (live[x]) cols.push(x);
  cols.any = any;                                // empty with any: only near the sides changed (a scroll bar's thumb)
  return cols;
}
// one number per piece of each row (over those columns, K pieces) and whether the piece is all one colour
function rowPrints(f, cols, K) {
  const { w, h, px } = f, hash = new Uint32Array(h * K), plain = new Uint8Array(h * K), per = Math.ceil(cols.length / K);
  for (let y = 0; y < h; y++) {
    const o = y * w;
    for (let k = 0; k < K; k++) {
      const i0 = k * per, i1 = Math.min(cols.length, i0 + per); if (i0 >= i1) { plain[y * K + k] = 1; continue; }
      const first = px[o + cols[i0]];
      let v = 2166136261 >>> 0, same = 1;
      for (let i = i0; i < i1; i++) { const p = px[o + cols[i]]; if (p !== first) same = 0; v = Math.imul(v ^ p, 16777619) >>> 0; }
      hash[y * K + k] = v; plain[y * K + k] = same;
    }
  }
  return { hash, plain };
}
// how well row y of B lines up with row y + dy of A: [pieces equal, pieces counted]
function rowLike(A, B, K, yB, yA) {
  let eq = 0, n = 0; const a = yA * K, b = yB * K;
  for (let k = 0; k < K; k++) { if (B.plain[b + k] && A.plain[a + k]) continue; n++; if (B.hash[b + k] === A.hash[a + k]) eq++; }
  return [eq, n];
}
const rowSame = (A, B, K, yB, yA) => { for (let k = 0; k < K; k++) if (B.hash[yB * K + k] !== A.hash[yA * K + k]) return false; return true; };

function joiner(opts) {
  const o = Object.assign({ cap: 0.4, minLike: 0.85 }, opts);
  let prev = null, top = -1, bottom = -1, moves = 0, height = 0;
  const parts = [];                                   // { w, h, px } pieces, top to bottom
  const cut = (f, y0, y1) => ({ w: f.w, h: y1 - y0, px: f.px.slice(y0 * f.w, y1 * f.w) });
  return {
    get moves() { return moves; },
    get height() { return height + (prev && bottom > 0 ? bottom : 0); },
    get middle() { return prev ? prev.h - Math.max(0, top) - Math.max(0, bottom) : 0; },
    first(f) { prev = f; height = 0; },
    /** a new view after the wheel turned. expect: how far it should have moved (0 = no idea).
     *  -> { status: "moved", dy, part } | { status: "same" } | { status: "lost", like } */
    add(f, expect) {
      if (f.w !== prev.w || f.h !== prev.h) return { status: "lost", like: 0 };
      const cols = liveColumns(prev, f);
      if (!cols.any) return { status: "same" };
      if (!cols.length) {           // only plain columns moved (a blank stretch): trust the move expected from the last turns
        if (!(expect > 0) || top < 0) return { status: "lost", like: 0 };
        return this.take(f, Math.round(expect), 1);
      }
      const K = Math.min(8, cols.length), A = rowPrints(prev, cols, K), B = rowPrints(f, cols, K), h = f.h;
      // the bands that stay put are measured on the first real move, then kept
      let t = top, b = bottom;
      if (t < 0) {
        const capN = Math.floor(h * o.cap);
        t = 0; while (t < capN && rowSame(A, B, K, t, t)) t++;
        b = 0; while (b < capN && rowSame(A, B, K, h - 1 - b, h - 1 - b)) b++;
      }
      const end = h - b, m = end - t;
      if (m < 24) return { status: "lost", like: 0 };
      // nothing moved in the middle: the end of the page, or the wheel did nothing
      // "it didn't move" is one of the answers too: something changing by itself (a spinner) mustn't look like a move
      let like0 = 1;
      { let eq = 0, n = 0; for (let y = t; y < end; y++) { const r = rowLike(A, B, K, y, y); eq += r[0]; n += r[1]; }
        if (n === 0 || eq >= n * 0.97) return { status: "same" }; like0 = eq / n; }
      const minOver = Math.max(8, Math.round(m * 0.08));
      let best = -1, bestDy = 0, counted = 0;
      for (let dy = 1; dy <= m - minOver; dy++) {
        let eq = 0, n = 0;
        for (let y = t; y < end - dy; y++) { const r = rowLike(A, B, K, y, y + dy); eq += r[0]; n += r[1]; }
        if (n < 3) continue;
        const like = eq / n;
        const closer = expect > 0 && Math.abs(dy - expect) < Math.abs(bestDy - expect);
        if (like > best + 0.002 || (Math.abs(like - best) <= 0.002 && closer)) { best = like; bestDy = dy; counted = n; }
      }
      // nothing to line up at the expected move (a blank stretch) and nothing better: trust the move the last turns made
      // (only when the view doesn't line up with itself either: then it did move)
      if (best < o.minLike && like0 < 0.6 && expect > 0 && expect < m - minOver && top >= 0) {
        let n = 0; for (let y = t; y < end - Math.round(expect); y++) n += rowLike(A, B, K, y, y + Math.round(expect))[1];
        if (n < 3) { best = 1; bestDy = Math.round(expect); counted = 0; }
      }
      if (like0 >= best - 0.002 || (best < o.minLike && like0 >= 0.6)) return { status: "same" };
      if (best < o.minLike || !counted && best !== 1) return { status: "lost", like: Math.max(0, best) };
      if (top < 0) { top = t; bottom = b; parts.push(cut(prev, 0, end)); height = end; }
      return this.take(f, bestDy, best);
    },
    take(f, dy, like) {
      const end = f.h - bottom, part = cut(f, end - dy, end);
      parts.push(part); height += part.h; prev = f; moves++;
      return { status: "moved", dy, part, like };
    },
    partsFrom(i) { return parts.slice(i); },
    /** the whole picture: the parts, then the bottom bar of the last view once */
    result() {
      if (!prev) return null;
      if (!parts.length) return prev;
      const list = parts.slice(); if (bottom > 0) list.push(cut(prev, prev.h - bottom, prev.h));
      const w = prev.w, H = list.reduce((s, p) => s + p.h, 0), px = new Uint32Array(w * H);
      let y = 0; for (const p of list) { px.set(p.px, y * w); y += p.h; }
      return { w, h: H, px };
    },
  };
}

const SPEEDS = { slow: { share: 0.4, ms: 650 }, normal: { share: 0.6, ms: 380 }, fast: { share: 0.78, ms: 220 } };
/** The loop. o: grab() -> frame, turn(notches) -> bool, other() -> bool (try another way to turn the wheel),
 *  speed() -> "slow"|"normal"|"fast", stopped() -> "" | "stop" | "cancel", step(info), maxPx, wait(ms).
 *  Resolves { why, frame } with why: "bottom" | "stop" | "cancel" | "max" | "lost" | "still" | "wheel" */
async function run(o) {
  const J = joiner(), wait = o.wait || ((ms) => new Promise((r) => setTimeout(r, ms)));
  J.first(await o.grab());
  let n = 1, per = 0, sames = 0, lost = 0, why = "", shown = 0;
  for (;;) {
    const s = o.stopped(); if (s) { why = s; break; }
    const sp = SPEEDS[o.speed()] || SPEEDS.normal;
    if (!(await o.turn(n))) { why = J.moves ? "lost" : "wheel"; break; }
    await wait(J.moves ? sp.ms : Math.max(sp.ms, 450));          // the first turn: a little longer, to measure it
    const f = await o.grab();
    const r = J.add(f, per * n);
    if (r.status === "same") {
      if (!J.moves) { if (await o.other()) continue; why = "still"; break; }     // never moved: the other way, once
      if (++sames >= 2) { why = "bottom"; break; }                // two turns in a row without a move: the end
      continue;
    }
    sames = 0;
    if (r.status === "lost") { if (++lost >= 2) { why = "lost"; break; } await wait(250); continue; }
    lost = 0;
    per = per ? per * 0.5 + (r.dy / n) * 0.5 : r.dy / n;
    n = Math.max(1, Math.min(15, Math.floor((J.middle * sp.share) / Math.max(1, per))));
    if (o.step) { const added = J.partsFrom(shown); shown += added.length; o.step({ parts: shown, height: J.height, added }); }
    if (J.height >= (o.maxPx || 30000)) { why = "max"; break; }
  }
  return { why, frame: why === "cancel" ? null : J.result(), moves: J.moves };
}

module.exports = { frameOf, joiner, run, SPEEDS };
