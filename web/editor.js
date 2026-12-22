/* aGoldenCapture's editor: a picture with shapes drawn on top (arrows, boxes, text, blur…), kept as a list so each one
 * can be moved, removed or undone. Everything is drawn at the picture's real size; the screen shows it scaled to fit.
 *   Editor.open(canvasEl, image)   image: HTMLImageElement / canvas / ImageBitmap
 *   Editor.dataUrl()               the finished picture as PNG
 */
"use strict";
const Editor = (() => {
  const TOOLS = [["move", "Move", "✥"], ["crop", "Crop", "⛶"], ["arrow", "Arrow", "↗"], ["line", "Line", "╱"], ["rect", "Box", "▭"], ["ellipse", "Circle", "◯"], ["pen", "Pen", "✎"],
    ["marker", "Highlight", "▮"], ["text", "Text", "T"], ["step", "Steps", "①"], ["blur", "Blur", "░"], ["pixel", "Pixelate", "▦"], ["spot", "Spotlight", "◐"], ["zoom", "Magnifier", "🔍"]];
  const COLORS = ["#e3b341", "#ff3b30", "#34c759", "#0a84ff", "#ffffff", "#000000"];
  let cv, g, base, objs = [], undo = [], redo = [], tool = "arrow", color = COLORS[1], size = 2, drag = null, picked = -1, dirty = false, onChange = () => {}, textBox = null, cropBox = null, seq = 1, editingText = null;
  /* what a new shape starts with (changed from the options row): fill 0 none / 1 solid / 2 see-through, dash 0 solid / 1 dashes / 2 dots, heads of an arrow, see-through, a plate behind text */
  const defs = { fill: 0, dash: 0, heads: "end", alpha: 1, bg: false };
  const NAMES = { arrow: "Arrow", line: "Line", rect: "Box", ellipse: "Circle", pen: "Pen", marker: "Highlight", text: "Text", step: "Step", blur: "Blur", pixel: "Pixelate", spot: "Spotlight", zoom: "Magnifier" };
  const isCover = (o) => o.type === "blur" || o.type === "pixel";
  const isLine = (o) => o.type === "line" || o.type === "arrow";
  const isBox = (o) => !o.pts && (o.type === "rect" || o.type === "ellipse" || o.type === "blur" || o.type === "pixel" || o.type === "marker" || o.type === "spot" || o.type === "zoom");
  /** Every shape is a layer: it gets an id and a name ("Arrow 2") the first time it is seen. */
  function tag(o) {
    if (!o.id) o.id = seq++; else seq = Math.max(seq, o.id + 1);
    if (!o.name) { let n = 0; const base = NAMES[o.type] || "Shape", re = new RegExp("^" + base + " (\\d+)$"); for (const x of objs) { const m = x !== o && x.name && re.exec(x.name); if (m) n = Math.max(n, +m[1]); } o.name = base + " " + (n + 1); }
    return o;
  }
  /** A new shape goes on top; blur and pixelate go under the drawings (they hide the picture, not the arrows pointing at it). */
  function add(o) { tag(o); if (isCover(o)) { let i = -1; objs.forEach((x, k) => { if (isCover(x)) i = k; }); objs.splice(i + 1, 0, o); } else objs.push(o); picked = objs.indexOf(o); return o; }
  const heads = (o) => o.heads || (o.type === "arrow" ? "end" : "none");
  const bent = (o) => !!(o.bx || o.by);
  const midOf = (o) => ({ x: (o.x1 + o.x2) / 2 + (o.bx || 0), y: (o.y1 + o.y2) / 2 + (o.by || 0) });        // the point a bent line passes through
  const ctrlOf = (o) => ({ x: (o.x1 + o.x2) / 2 + 2 * (o.bx || 0), y: (o.y1 + o.y2) / 2 + 2 * (o.by || 0) });
  function linePts(o, n) { const c = ctrlOf(o), out = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; out.push([u * u * o.x1 + 2 * u * t * c.x + t * t * o.x2, u * u * o.y1 + 2 * u * t * c.y + t * t * o.y2]); } return out; }
  function ptsBox(pts) { let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity; for (const q of pts) { a = Math.min(a, q[0]); b = Math.min(b, q[1]); c = Math.max(c, q[0]); d = Math.max(d, q[1]); } return { x: a, y: b, w: c - a, h: d - b }; }
  function segDist(p, a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((p.x - a[0]) * dx + (p.y - a[1]) * dy) / l)) : 0; return Math.hypot(p.x - a[0] - t * dx, p.y - a[1] - t * dy); }
  function polyDist(p, pts) { let d = Infinity; if (pts.length === 1) return Math.hypot(p.x - pts[0][0], p.y - pts[0][1]); for (let i = 1; i < pts.length; i++) d = Math.min(d, segDist(p, pts[i - 1], pts[i])); return d; }

  const W = () => base.width, H = () => base.height;
  const unit = () => Math.max(1, Math.round(Math.max(W(), H()) / 700));           // one "size step" in picture pixels
  const lw = (o) => (o.size || 2) * 2 * unit();
  const snap = () => ({ base, objs: JSON.parse(JSON.stringify(objs)) });
  function push() { undo.push(snap()); if (undo.length > 60) undo.shift(); redo = []; dirty = true; onChange(); }
  function restore(s) { base = s.base; objs = s.objs; picked = -1; if (cropBox) cropBox = { x: 0, y: 0, w: base.width, h: base.height }; fit(); draw(); onChange(); }

  function fit() { cv.width = W(); cv.height = H(); }
  function pos(e) { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * W(), y: ((e.clientY - r.top) / r.height) * H() }; }
  const norm = (o) => ({ x: Math.min(o.x1, o.x2), y: Math.min(o.y1, o.y2), w: Math.abs(o.x2 - o.x1), h: Math.abs(o.y2 - o.y1) });
  function bounds(o) {
    if (o.type === "pen" || o.type === "marker" && o.pts) { let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity; for (const p of o.pts) { a = Math.min(a, p[0]); b = Math.min(b, p[1]); c = Math.max(c, p[0]); d = Math.max(d, p[1]); } const m = lw(o); return { x: a - m, y: b - m, w: c - a + 2 * m, h: d - b + 2 * m }; }
    if (o.type === "text") { g.font = font(o); const lines = o.text.split("\n"); const w = Math.max(...lines.map((l) => g.measureText(l).width)); const lh = o.px * 1.25; return { x: o.x1 - 4, y: o.y1 - 4, w: w + 8, h: lines.length * lh + 8 }; }
    if (o.type === "step") { const r = stepR(o); return { x: o.x1 - r, y: o.y1 - r, w: 2 * r, h: 2 * r }; }
    if (isLine(o) && bent(o)) { const b = ptsBox(linePts(o, 16)), m = lw(o) + 6; return { x: b.x - m, y: b.y - m, w: b.w + 2 * m, h: b.h + 2 * m }; }
    const n = norm(o), m = lw(o) + 6; return { x: n.x - m, y: n.y - m, w: n.w + 2 * m, h: n.h + 2 * m };
  }
  const font = (o) => `700 ${o.px}px system-ui,"Segoe UI",Roboto,sans-serif`;
  const stepR = (o) => (10 + (o.size || 2) * 4) * unit();

  function drawObj(o) {
    g.save();
    g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = o.color; g.fillStyle = o.color; g.lineWidth = lw(o);
    if (o.alpha && o.alpha < 1) g.globalAlpha = o.alpha;
    const A = g.globalAlpha, dashOn = () => { if (o.dash === 1) g.setLineDash([lw(o) * 3, lw(o) * 2.2]); else if (o.dash === 2) g.setLineDash([0.01, lw(o) * 2]); }, dashOff = () => g.setLineDash([]);
    if (o.type === "rect" || o.type === "ellipse") {
      const n = norm(o); g.beginPath();
      if (o.type === "rect") g.rect(n.x, n.y, n.w, n.h); else g.ellipse(n.x + n.w / 2, n.y + n.h / 2, Math.max(1, n.w / 2), Math.max(1, n.h / 2), 0, 0, Math.PI * 2);
      if (o.fill) { g.globalAlpha = A * (o.fill === 2 ? 0.3 : 1); g.fill(); g.globalAlpha = A; }
      dashOn(); g.stroke(); dashOff();
    }
    else if (isLine(o)) {
      const c = ctrlOf(o), hd = heads(o), len = Math.hypot(o.x2 - o.x1, o.y2 - o.y1), head = hd === "none" ? 0 : Math.min(len * 0.45, lw(o) * 4.5);
      const a2 = Math.atan2(o.y2 - c.y, o.x2 - c.x), a1 = Math.atan2(o.y1 - c.y, o.x1 - c.x), e2 = hd === "end" || hd === "both", e1 = hd === "start" || hd === "both";
      const sx = o.x1 - (e1 ? Math.cos(a1) * head * 0.7 : 0), sy = o.y1 - (e1 ? Math.sin(a1) * head * 0.7 : 0), ex = o.x2 - (e2 ? Math.cos(a2) * head * 0.7 : 0), ey = o.y2 - (e2 ? Math.sin(a2) * head * 0.7 : 0);
      g.beginPath(); g.moveTo(sx, sy); if (bent(o)) g.quadraticCurveTo(c.x, c.y, ex, ey); else g.lineTo(ex, ey); dashOn(); g.stroke(); dashOff();
      const tip = (x, y, a) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x - head * Math.cos(a - 0.45), y - head * Math.sin(a - 0.45)); g.lineTo(x - head * Math.cos(a + 0.45), y - head * Math.sin(a + 0.45)); g.closePath(); g.fill(); };
      if (head && e2) tip(o.x2, o.y2, a2); if (head && e1) tip(o.x1, o.y1, a1);
    } else if (o.type === "pen" || (o.type === "marker" && o.pts)) {
      if (o.type === "marker") { g.globalAlpha = A * 0.4; g.lineWidth = lw(o) * 4; g.lineCap = "butt"; }
      g.beginPath(); o.pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); if (o.pts.length === 1) g.lineTo(o.pts[0][0] + 0.1, o.pts[0][1]); g.stroke();
    } else if (o.type === "text") {
      g.font = font(o); g.textBaseline = "top"; const lh = o.px * 1.25;
      const light = o.color === "#000000" || o.color === "#0a84ff";
      if (o.bg) { const b = bounds(o), pad = o.px * 0.22; g.fillStyle = light ? "rgba(255,255,255,.9)" : "rgba(15,17,20,.85)"; g.beginPath(); if (g.roundRect) g.roundRect(b.x - pad, b.y - pad, b.w + 2 * pad, b.h + 2 * pad, o.px * 0.3); else g.rect(b.x - pad, b.y - pad, b.w + 2 * pad, b.h + 2 * pad); g.fill(); g.fillStyle = o.color; g.font = font(o); }
      g.lineWidth = Math.max(2, o.px / 7); g.strokeStyle = o.color === "#000000" || o.color === "#0a84ff" ? "rgba(255,255,255,.9)" : "rgba(0,0,0,.85)";
      o.text.split("\n").forEach((l, i) => { if (!o.bg) g.strokeText(l, o.x1, o.y1 + i * lh); g.fillText(l, o.x1, o.y1 + i * lh); });
    } else if (o.type === "step") {
      const r = stepR(o); g.beginPath(); g.arc(o.x1, o.y1, r, 0, Math.PI * 2); g.fill(); g.lineWidth = Math.max(2, r / 7); g.strokeStyle = "rgba(0,0,0,.6)"; g.stroke();
      g.fillStyle = o.color === "#ffffff" || o.color === "#e3b341" ? "#14161a" : "#ffffff"; g.font = `700 ${Math.round(r * 1.15)}px system-ui,sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(o.n), o.x1, o.y1 + r * 0.06);
    } else if (o.type === "blur" || o.type === "pixel") {
      const n = norm(o); const x = Math.max(0, Math.round(n.x)), y = Math.max(0, Math.round(n.y)), w = Math.min(W() - x, Math.round(n.w)), h = Math.min(H() - y, Math.round(n.h));
      if (w > 1 && h > 1) {
        const k = o.type === "pixel" ? Math.max(4, (o.size || 2) * 4 * unit()) : Math.max(3, (o.size || 2) * 3 * unit());
        const t = document.createElement("canvas"); t.width = Math.max(1, Math.round(w / k)); t.height = Math.max(1, Math.round(h / k));
        const tg = t.getContext("2d"); tg.imageSmoothingEnabled = o.type === "blur"; tg.drawImage(base, x, y, w, h, 0, 0, t.width, t.height);
        g.imageSmoothingEnabled = o.type === "blur"; if (o.type === "blur") g.imageSmoothingQuality = "low";
        g.drawImage(t, 0, 0, t.width, t.height, x, y, w, h); g.imageSmoothingEnabled = true;
      }
    } else if (o.type === "marker") { const n = norm(o); g.globalAlpha = A * 0.4; g.fillRect(n.x, n.y, n.w, n.h); }
    else if (o.type === "spot") {          // Spotlight (12-10): everything else dimmed, the area kept bright with soft corners
      const n = norm(o), r = Math.min(n.w, n.h) * 0.08;
      g.fillStyle = "rgba(0,0,0," + Math.min(0.85, 0.35 + (o.size || 2) * 0.08) + ")"; g.beginPath(); g.rect(0, 0, W(), H());
      if (g.roundRect) g.roundRect(n.x, n.y, n.w, n.h, r); else g.rect(n.x, n.y, n.w, n.h); g.fill("evenodd");
    } else if (o.type === "zoom") {        // Magnifier (12-10): what's under the circle, twice as big, with a ring around it
      const n = norm(o), cx = n.x + n.w / 2, cy = n.y + n.h / 2, rx = Math.max(1, n.w / 2), ry = Math.max(1, n.h / 2);
      g.save(); g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); g.clip();
      g.imageSmoothingQuality = "high"; g.drawImage(base, cx - rx / 2, cy - ry / 2, rx, ry, n.x, n.y, n.w, n.h); g.restore();
      g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); g.lineWidth = lw(o) + 4 * unit(); g.strokeStyle = "rgba(255,255,255,.9)"; g.stroke();
      g.lineWidth = lw(o); g.strokeStyle = o.color; g.stroke();
    }
    g.restore();
  }
  /* The crop magnifier sits on the page beside the picture, never painted on it: in the empty room around the picture when
     there is enough (it shrinks to fit, down to 60 px), else beside the corner being moved on the outside of the frame. */
  function showLoupe(lp) {
    let el = showLoupe.el;
    if (!lp) { if (el) el.style.display = "none"; return; }
    const st = cv.parentElement; if (!st) return;
    if (!el) { el = showLoupe.el = document.createElement("canvas"); el.className = "edLoupe"; el.style.cssText = "position:absolute;pointer-events:none;z-index:5;border:1px solid #e3b341;border-radius:4px;background:#14161a;box-shadow:0 2px 12px rgba(0,0,0,.6)"; }
    if (el.parentElement !== st) { if (getComputedStyle(st).position === "static") st.style.position = "relative"; st.appendChild(el); }
    const sr = st.getBoundingClientRect(), ratio = sr.width / (st.offsetWidth || 1) || 1, r = cv.getBoundingClientRect(), sw = st.clientWidth, sh = st.clientHeight;
    const L = (x) => (x - sr.left) / ratio - st.clientLeft, T = (y) => (y - sr.top) / ratio - st.clientTop;     // page pixels inside the stage
    const pl = Math.max(0, L(r.left)), pt = Math.max(0, T(r.top)), pr = Math.min(sw, L(r.right)), pb = Math.min(sh, T(r.bottom));
    const px = L(r.left + (lp.fx / W()) * r.width), py = T(r.top + (lp.fy / H()) * r.height), n = cropBox;
    const lab = 20, gap = 6, MAX = 153, MIN = 60, clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    // the room on each side of the picture; the side nearest the corner being moved wins when it is roomy enough
    const sides = [["r", sw - pr - 2 * gap, sh - 2 * gap, Math.abs(pr - px)], ["l", pl - 2 * gap, sh - 2 * gap, Math.abs(px - pl)], ["b", sw - 2 * gap, sh - pb - 2 * gap, Math.abs(pb - py)], ["t", sw - 2 * gap, pt - 2 * gap, Math.abs(py - pt)]]
      .map(([k, w, h, d]) => ({ k, S: Math.min(MAX, w, h - lab), d })).filter((o) => o.S >= MIN).sort((a, b) => (b.S >= MAX - 1) - (a.S >= MAX - 1) || a.d - b.d || b.S - a.S);
    let S, bx, by;
    if (sides.length) {
      const o = sides[0]; S = Math.floor(o.S);
      if (o.k === "r" || o.k === "l") { bx = o.k === "r" ? pr + gap : pl - gap - S; by = clamp(py - (S + lab) / 2, gap, sh - gap - S - lab); }
      else { by = o.k === "b" ? pb + gap : pt - gap - S - lab; bx = clamp(px - S / 2, gap, sw - gap - S); }
    } else {      // the picture fills the stage: beside the corner, on the outside of the frame when there is room
      S = Math.max(MIN, Math.min(MAX, Math.floor(Math.min(sw, sh - lab) / 3)));
      const g2 = 26, right = lp.fx > n.x + n.w / 2, bottom = lp.fy > n.y + n.h / 2;
      bx = lp.vert ? (right ? px + g2 : px - g2 - S) : px - S / 2; by = lp.horiz ? (bottom ? py + g2 : py - g2 - S - lab) : py - S / 2;
      if (bx + S > sw) bx = px - g2 - S; if (bx < 0) bx = px + g2; if (by + S + lab > sh) by = py - g2 - S - lab; if (by < 0) by = py + g2;
      bx = clamp(bx, 0, sw - S); by = clamp(by, 0, sh - S - lab);
    }
    const dpr = Math.max(1, Math.min(3, (window.devicePixelRatio || 1) * ratio)), cw = Math.round(S * dpr), ch = Math.round((S + lab) * dpr);
    if (el.width !== cw || el.height !== ch) { el.width = cw; el.height = ch; }
    el.style.width = S + "px"; el.style.height = S + lab + "px"; el.style.left = Math.round(bx) + "px"; el.style.top = Math.round(by) + "px"; el.style.display = "block";
    const x = el.getContext("2d"), Z = S / lp.N, c = (lp.N >> 1) * Z;
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.imageSmoothingEnabled = false; x.fillStyle = "#14161a"; x.fillRect(0, 0, S, S + lab);
    x.drawImage(draw.lp, 0, 0, lp.N, lp.N, 0, 0, S, S);
    x.strokeStyle = "#e3b341"; x.lineWidth = 1.5; x.beginPath();        // where the frame's edge runs
    if (lp.vert) { x.moveTo(c, 0); x.lineTo(c, S); } if (lp.horiz) { x.moveTo(0, c); x.lineTo(S, c); }
    x.stroke();
    x.fillStyle = "#eceef2"; x.font = (S < 120 ? 10 : 12) + "px ui-monospace,Consolas,monospace"; x.textBaseline = "middle";      // a narrow one shows only the size
    x.fillText(S < 120 ? Math.round(n.w) + "×" + Math.round(n.h) : Math.round(n.w) + " × " + Math.round(n.h) + "  " + lp.fx + "," + lp.fy, 4, S + lab / 2 + 1);
  }
  function draw(forExport) {
    g.clearRect(0, 0, W(), H()); g.drawImage(base, 0, 0);
    for (const o of objs) if (!o.hidden && o !== editingText) drawObj(o);       // bottom layer first
    if (forExport) return;
    // while a corner or side of the crop frame is being moved: a magnified view of exactly where it sits
    let loupe = null;
    if (cropBox && drag && drag.type === "crop" && drag.part !== "move") {
      const n = cropBox, part = drag.part, N = 17;
      let fx, fy, vert = true, horiz = true;
      if (part === "new") { const c = drag.cur || drag.at; fx = Math.abs(c.x - n.x) < Math.abs(c.x - (n.x + n.w)) ? n.x : n.x + n.w; fy = Math.abs(c.y - n.y) < Math.abs(c.y - (n.y + n.h)) ? n.y : n.y + n.h; }
      else {
        fx = part.includes("w") ? n.x : part.includes("e") ? n.x + n.w : n.x + n.w / 2; fy = part.includes("n") ? n.y : part.includes("s") ? n.y + n.h : n.y + n.h / 2;
        vert = part.includes("w") || part.includes("e"); horiz = part.includes("n") || part.includes("s");
      }
      fx = Math.round(fx); fy = Math.round(fy);
      if (!draw.lp) { draw.lp = document.createElement("canvas"); draw.lp.width = draw.lp.height = N; }
      const lg = draw.lp.getContext("2d"); lg.fillStyle = "#14161a"; lg.fillRect(0, 0, N, N);
      lg.drawImage(cv, fx - (N >> 1), fy - (N >> 1), N, N, 0, 0, N, N);      // taken before the frame and the dimming are drawn
      loupe = { fx, fy, vert, horiz, N, right: fx > n.x + n.w / 2, bottom: fy > n.y + n.h / 2 };
    }
    if (cropBox) {       // the crop frame: dimmed outside, thirds inside, a handle on every corner and side
      const n = cropBox, hs = handleSize();
      g.save(); g.fillStyle = "rgba(0,0,0,.55)"; g.beginPath(); g.rect(0, 0, W(), H()); g.rect(n.x, n.y, n.w, n.h); g.fill("evenodd");
      g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = Math.max(1, unit() * 0.75); g.beginPath();
      for (let i = 1; i < 3; i++) { g.moveTo(n.x + (n.w * i) / 3, n.y); g.lineTo(n.x + (n.w * i) / 3, n.y + n.h); g.moveTo(n.x, n.y + (n.h * i) / 3); g.lineTo(n.x + n.w, n.y + (n.h * i) / 3); }
      g.stroke();
      g.strokeStyle = "#e3b341"; g.lineWidth = Math.max(1.5, hs / 9); g.strokeRect(n.x, n.y, n.w, n.h);
      g.fillStyle = "#e3b341"; g.strokeStyle = "#14161a"; g.lineWidth = Math.max(1, hs / 12);
      for (const [hx, hy] of handles()) { g.beginPath(); g.rect(hx - hs / 2, hy - hs / 2, hs, hs); g.fill(); g.stroke(); }
      g.restore();
    }
    showLoupe(loupe);
    const so = objs[picked];
    if (so && !so.hidden && !cropBox && so !== editingText) {       // the selected shape: a dashed frame, and the points it can be reshaped by
      const k = scale(); g.save(); g.strokeStyle = "#e3b341"; g.lineWidth = 1.5 * k;
      if (!isLine(so)) { const b = bounds(so); g.setLineDash([6 * k, 4 * k]); g.strokeRect(b.x, b.y, b.w, b.h); g.setLineDash([]); }
      else if (bent(so)) { const m = midOf(so); g.globalAlpha = 0.5; g.setLineDash([4 * k, 4 * k]); g.beginPath(); g.moveTo(so.x1, so.y1); g.lineTo(m.x, m.y); g.lineTo(so.x2, so.y2); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
      if (!so.locked) { const hs = 11 * k; g.lineWidth = Math.max(1, 1.5 * k); for (const h of grips(so)) { g.beginPath(); if (h.round) g.arc(h.x, h.y, hs / 2, 0, Math.PI * 2); else g.rect(h.x - hs / 2, h.y - hs / 2, hs, hs); g.fillStyle = h.soft ? "#14161a" : "#e3b341"; g.strokeStyle = h.soft ? "#e3b341" : "#14161a"; g.fill(); g.stroke(); } }
      g.restore();
    }
  }

  /* ---- crop frame ---- */
  const scale = () => { const r = cv.getBoundingClientRect(); return r.width ? W() / r.width : 1; };      // picture pixels per screen pixel
  const handleSize = () => 14 * scale();
  const HANDLES = ["nw", "n", "ne", "e", "se", "s", "sw", "w"];
  function handles() { const n = cropBox; return [[n.x, n.y], [n.x + n.w / 2, n.y], [n.x + n.w, n.y], [n.x + n.w, n.y + n.h / 2], [n.x + n.w, n.y + n.h], [n.x + n.w / 2, n.y + n.h], [n.x, n.y + n.h], [n.x, n.y + n.h / 2]]; }
  function cropHit(p) {
    const reach = 22 * scale(), hs = handles();
    let best = -1, bd = reach;
    hs.forEach((h, i) => { const d = Math.hypot(p.x - h[0], p.y - h[1]); if (d < bd) { bd = d; best = i; } });
    if (best >= 0) return HANDLES[best];
    const n = cropBox, edge = 12 * scale(), inX = p.x > n.x - edge && p.x < n.x + n.w + edge, inY = p.y > n.y - edge && p.y < n.y + n.h + edge;
    if (inY && Math.abs(p.x - n.x) < edge) return "w"; if (inY && Math.abs(p.x - n.x - n.w) < edge) return "e";
    if (inX && Math.abs(p.y - n.y) < edge) return "n"; if (inX && Math.abs(p.y - n.y - n.h) < edge) return "s";
    return p.x > n.x && p.x < n.x + n.w && p.y > n.y && p.y < n.y + n.h ? "move" : "new";
  }
  const CURSOR = { nw: "nwse-resize", se: "nwse-resize", ne: "nesw-resize", sw: "nesw-resize", n: "ns-resize", s: "ns-resize", e: "ew-resize", w: "ew-resize", move: "move", new: "crosshair" };
  function cropDrag(p, e) {
    const d = drag, b = d.from, min = Math.min(24 * scale(), W(), H());
    let x1 = b.x, y1 = b.y, x2 = b.x + b.w, y2 = b.y + b.h;
    const dx = p.x - d.at.x, dy = p.y - d.at.y;
    if (d.part === "move") { const mx = Math.max(-b.x, Math.min(W() - b.x - b.w, dx)), my = Math.max(-b.y, Math.min(H() - b.y - b.h, dy)); cropBox = { x: b.x + mx, y: b.y + my, w: b.w, h: b.h }; return; }
    if (d.part === "new") { x1 = Math.min(d.at.x, p.x); x2 = Math.max(d.at.x, p.x); y1 = Math.min(d.at.y, p.y); y2 = Math.max(d.at.y, p.y); }
    else {
      if (d.part.includes("w")) x1 = Math.min(b.x + dx, x2 - min); if (d.part.includes("e")) x2 = Math.max(b.x + b.w + dx, x1 + min);
      if (d.part.includes("n")) y1 = Math.min(b.y + dy, y2 - min); if (d.part.includes("s")) y2 = Math.max(b.y + b.h + dy, y1 + min);
      if (e.shiftKey && d.part.length === 2) {            // Shift on a corner keeps the shape
        const r = b.w / b.h; let w = x2 - x1, h = y2 - y1; if (w / h > r) w = h * r; else h = w / r;
        if (d.part.includes("w")) x1 = x2 - w; else x2 = x1 + w; if (d.part.includes("n")) y1 = y2 - h; else y2 = y1 + h;
      }
    }
    x1 = Math.max(0, x1); y1 = Math.max(0, y1); x2 = Math.min(W(), x2); y2 = Math.min(H(), y2);
    cropBox = { x: x1, y: y1, w: Math.max(1, x2 - x1), h: Math.max(1, y2 - y1) };
  }
  function renumber() { let n = 0; for (const o of objs) if (o.type === "step") o.n = ++n; }
  function cropReset() { cropBox = { x: 0, y: 0, w: W(), h: H() }; }

  /* ---- reshaping a shape after it was drawn ---- */
  /** The points a shape can be grabbed by: both ends and the bend of a line, corners and sides of a box, corners of a drawing, the corner of a text. */
  function grips(o) {
    if (isLine(o)) { const m = midOf(o); return [{ id: "p1", x: o.x1, y: o.y1, round: true }, { id: "p2", x: o.x2, y: o.y2, round: true }, { id: "mid", x: m.x, y: m.y, round: true, soft: !bent(o) }]; }
    if (isBox(o)) { const n = norm(o); return HANDLES.map((id) => ({ id, x: id.includes("w") ? n.x : id.includes("e") ? n.x + n.w : n.x + n.w / 2, y: id.includes("n") ? n.y : id.includes("s") ? n.y + n.h : n.y + n.h / 2 })); }
    if (o.pts) { const b = ptsBox(o.pts); return [{ id: "nw", x: b.x, y: b.y }, { id: "ne", x: b.x + b.w, y: b.y }, { id: "se", x: b.x + b.w, y: b.y + b.h }, { id: "sw", x: b.x, y: b.y + b.h }]; }
    if (o.type === "text" || o.type === "step") { const b = bounds(o); return [{ id: "size", x: b.x + b.w, y: b.y + b.h }]; }
    return [];
  }
  function gripHit(o, p) { const reach = 16 * scale(); let best = null, bd = reach; for (const h of grips(o)) { const d = Math.hypot(p.x - h.x, p.y - h.y); if (d < bd) { bd = d; best = h.id; } } return best; }
  /** Is this point on the shape? Lines and drawings by how close the point is to the stroke, the rest by their frame. */
  function hit(o, p) {
    const reach = 8 * scale();
    if (isLine(o)) return polyDist(p, bent(o) ? linePts(o, 20) : [[o.x1, o.y1], [o.x2, o.y2]]) <= lw(o) / 2 + reach;
    if (o.pts) return polyDist(p, o.pts) <= lw(o) * (o.type === "marker" ? 2 : 0.5) + reach;
    const b = bounds(o); return p.x >= b.x && p.y >= b.y && p.x <= b.x + b.w && p.y <= b.y + b.h;
  }
  function topAt(p) { for (let i = objs.length - 1; i >= 0; i--) if (!objs[i].hidden && !objs[i].locked && hit(objs[i], p)) return i; return -1; }
  /** Shift while placing an end of a line: straight across, straight up, or every 15° between. */
  function snapAngle(p, ax, ay) { const d = Math.hypot(p.x - ax, p.y - ay), a = Math.round(Math.atan2(p.y - ay, p.x - ax) / (Math.PI / 12)) * (Math.PI / 12); return { x: ax + Math.cos(a) * d, y: ay + Math.sin(a) * d }; }
  function gripDrag(p, e) {
    const d = drag, o = d.o, f = d.from, id = d.grip;
    if (isLine(o)) {
      if (id === "p1") { const q = e.shiftKey ? snapAngle(p, f.x2, f.y2) : p; o.x1 = q.x; o.y1 = q.y; }
      else if (id === "p2") { const q = e.shiftKey ? snapAngle(p, f.x1, f.y1) : p; o.x2 = q.x; o.y2 = q.y; }
      else { let bx = p.x - (o.x1 + o.x2) / 2, by = p.y - (o.y1 + o.y2) / 2; if (Math.hypot(bx, by) < 7 * scale()) bx = by = 0; if (bx || by) { o.bx = bx; o.by = by; } else { delete o.bx; delete o.by; } }      // back near the middle: straight again
      return;
    }
    if (isBox(o)) {
      const n = norm(f); let x1 = n.x, y1 = n.y, x2 = n.x + n.w, y2 = n.y + n.h;
      if (id.includes("w")) x1 = p.x; if (id.includes("e")) x2 = p.x; if (id.includes("n")) y1 = p.y; if (id.includes("s")) y2 = p.y;
      if (e.shiftKey && id.length === 2 && n.w > 0 && n.h > 0) {            // Shift on a corner keeps the shape
        const r = n.w / n.h; let w = Math.abs(x2 - x1), h = Math.abs(y2 - y1); if (w / h > r) h = w / r; else w = h * r;
        if (id.includes("w")) x1 = x2 - Math.sign(x2 - x1 || 1) * w; else x2 = x1 + Math.sign(x2 - x1 || 1) * w; if (id.includes("n")) y1 = y2 - Math.sign(y2 - y1 || 1) * h; else y2 = y1 + Math.sign(y2 - y1 || 1) * h;
      }
      o.x1 = x1; o.y1 = y1; o.x2 = x2; o.y2 = y2; return;
    }
    if (o.pts) {
      const b = ptsBox(f.pts), ax = id.includes("w") ? b.x + b.w : b.x, ay = id.includes("n") ? b.y + b.h : b.y, cx = id.includes("w") ? b.x : b.x + b.w, cy = id.includes("n") ? b.y : b.y + b.h;
      let sx = b.w > 1 ? (p.x - ax) / (cx - ax) : 1, sy = b.h > 1 ? (p.y - ay) / (cy - ay) : 1;
      if (e.shiftKey) { const s = Math.max(Math.abs(sx), Math.abs(sy)); sx = Math.sign(sx || 1) * s; sy = Math.sign(sy || 1) * s; }
      o.pts = f.pts.map((q) => [ax + (q[0] - ax) * sx, ay + (q[1] - ay) * sy]); return;
    }
    if (o.type === "text") { const k = Math.max(0.15, Math.max((p.x - f.x1) / Math.max(1, d.box.w - 4), (p.y - f.y1) / Math.max(1, d.box.h - 4))); o.px = Math.max(8, Math.min(W(), f.px * k)); return; }
    if (o.type === "step") { const r = Math.max(Math.abs(p.x - f.x1), Math.abs(p.y - f.y1)); o.size = Math.max(0.5, Math.min(40, (r / unit() - 10) / 4)); }
  }
  function shift(o, dx, dy) { if (o.pts) o.pts = o.pts.map((q) => [q[0] + dx, q[1] + dy]); else { o.x1 += dx; o.y1 += dy; if (o.x2 != null) { o.x2 += dx; o.y2 += dy; } } }

  function start(e) {
    if (e.button != null && e.button !== 0) return;
    commitText();
    const p = pos(e);
    try { cv.setPointerCapture(e.pointerId); } catch (x) {}
    if (tool === "crop") {
      if (!cropBox) cropReset();
      const part = cropHit(p), now = Date.now();
      if (part === "move" && drag === null && now - (start.tap || 0) < 350) { start.tap = 0; cropApply(); return; }   // double tap inside = apply
      start.tap = part === "move" ? now : 0;
      drag = { type: "crop", part, at: p, from: Object.assign({}, cropBox) }; draw(); return;
    }
    // the selected shape's points come first, whatever the tool: draw an arrow, then pull its end where it should be
    const so = objs[picked];
    if (so && !so.hidden && !so.locked) { const gh = gripHit(so, p); if (gh) { drag = { type: "grip", o: so, grip: gh, at: p, from: JSON.parse(JSON.stringify(so)), box: bounds(so), moved: false }; draw(); return; } }
    if (tool === "move") {
      const was = picked, now = Date.now(); picked = topAt(p);
      if (picked >= 0 && picked === was && objs[picked].type === "text" && now - (start.tap2 || 0) < 400) { start.tap2 = 0; editText(picked); return; }      // double tap on a text: type in it again
      start.tap2 = now;
      drag = picked >= 0 ? { type: "move", last: p, moved: false } : null; draw(); onChange(); return;
    }
    if (tool === "text") { askText(p, e); return; }
    if (tool === "step") { push(); add({ type: "step", x1: p.x, y1: p.y, n: objs.filter((o) => o.type === "step").length + 1, color, size, alpha: defs.alpha }); draw(); onChange(); return; }
    const o = tool === "pen" || tool === "marker" ? { type: tool, pts: [[p.x, p.y]], color: tool === "marker" && color === COLORS[1] ? "#ffe500" : color, size }
      : { type: tool, x1: p.x, y1: p.y, x2: p.x, y2: p.y, color, size };
    if (!isCover(o) && defs.alpha < 1) o.alpha = defs.alpha;
    if (tool === "rect" || tool === "ellipse") { if (defs.fill) o.fill = defs.fill; if (defs.dash) o.dash = defs.dash; }
    if (tool === "arrow") { if (defs.heads !== "end") o.heads = defs.heads; if (defs.dash) o.dash = defs.dash; }
    if (tool === "line" && defs.dash) o.dash = defs.dash;
    drag = { type: tool, obj: o };
    push(); add(o);
    draw();
  }
  function move(e) {
    if (!drag) {
      if (e.pointerType !== "mouse") return;
      if (tool === "crop" && cropBox) { cv.style.cursor = CURSOR[cropHit(pos(e))]; return; }
      const so = objs[picked], p = pos(e), gh = so && !so.hidden && !so.locked ? gripHit(so, p) : null;
      cv.style.cursor = gh ? (CURSOR[gh] || "pointer") : tool === "move" ? (topAt(p) >= 0 ? "move" : "default") : tool === "text" ? "text" : "crosshair";
      return;
    }
    const p = pos(e);
    if (drag.type === "crop") { drag.cur = p; cropDrag(p, e); draw(); onChange(); return; }
    if (drag.type === "grip") { if (!drag.moved) { if (Math.hypot(p.x - drag.at.x, p.y - drag.at.y) < 2 * scale()) return; push(); drag.moved = true; } gripDrag(p, e); draw(); return; }
    if (drag.type === "move") { const dx = p.x - drag.last.x, dy = p.y - drag.last.y; if (!drag.moved) { push(); drag.moved = true; } drag.last = p; shift(objs[picked], dx, dy); }
    else if (drag.obj.pts) drag.obj.pts.push([p.x, p.y]);
    else {
      const o = drag.obj; o.x2 = p.x; o.y2 = p.y;
      if (e.shiftKey && (drag.type === "rect" || drag.type === "ellipse")) { const s = Math.max(Math.abs(p.x - o.x1), Math.abs(p.y - o.y1)); o.x2 = o.x1 + Math.sign(p.x - o.x1) * s; o.y2 = o.y1 + Math.sign(p.y - o.y1) * s; }
      else if (e.shiftKey && isLine(o)) { const q = snapAngle(p, o.x1, o.y1); o.x2 = q.x; o.y2 = q.y; }
    }
    draw();
  }
  function end() {
    if (!drag) return;
    const d = drag; drag = null;
    if (d.type === "crop") { if (cropBox.w < 8 || cropBox.h < 8) cropBox = d.from; draw(); onChange(); return; }
    if (d.type !== "move" && d.type !== "grip" && d.obj && !d.obj.pts) { const n = norm(d.obj); if (n.w < 3 && n.h < 3) { const i = objs.indexOf(d.obj); if (i >= 0) objs.splice(i, 1); undo.pop(); picked = -1; } }       // a click without a drag isn't a shape
    draw(); onChange();
  }
  function cropApply() {
    if (!cropBox) return false;
    const n = cropBox;
    if (n.w >= W() - 1 && n.h >= H() - 1) { draw(); return false; }       // the whole picture: nothing to cut
    cropBox = null; crop(n); cropReset(); draw(); onChange(); return true;
  }
  function crop(n) {
    push();
    const x = Math.max(0, Math.round(n.x)), y = Math.max(0, Math.round(n.y)), w = Math.min(W() - x, Math.round(n.w)), h = Math.min(H() - y, Math.round(n.h));
    const u0 = unit(), c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d").drawImage(base, x, y, w, h, 0, 0, w, h);
    base = c; const k = u0 / unit();        // the layers stay layers: moved with the cut, and kept as thick as they looked
    for (const o of objs) { shift(o, -x, -y); if (k !== 1 && o.type !== "text") o.size = (o.size || 2) * k; }
    picked = -1; fit(); draw(); onChange();
  }

  /* typing text: a box placed where you clicked, Enter to keep it (Shift+Enter for a new line) */
  function askText(p, e, old) {
    const r = cv.getBoundingClientRect(), px = old ? old.px : (14 + size * 8) * unit();
    const t = document.createElement("textarea");
    t.rows = 1; t.spellcheck = false; t.className = "edType";       // the editor's own window hides everything but the editor: this box is part of it
    t.style.cssText = `position:fixed;left:100px;top:0;z-index:50;min-width:140px;background:rgba(20,22,26,.92);color:${old ? old.color : color};border:1px solid #e3b341;border-radius:6px;padding:4px 6px;outline:none;resize:none;overflow:hidden`;
    document.body.appendChild(t);
    // the app's text size (page zoom) scales what is written here: measure by how much, so the box lands under the pointer
    let k = t.getBoundingClientRect().left / 100; if (!(k > 0.2 && k < 5)) k = 1;
    const vw = innerWidth, vh = innerHeight, fs = Math.max(13, (px * r.width) / W());
    const x = Math.max(4, Math.min(e.clientX, vw - 150 * k)), y = Math.max(4, Math.min(e.clientY - 4, vh - (fs + 16)));      // never off the window
    t.style.left = x / k + "px"; t.style.top = y / k + "px"; t.style.maxWidth = Math.max(160, vw - x - 6) / k + "px"; t.style.font = `700 ${fs / k}px system-ui,sans-serif`;
    textBox = { el: t, p, px, old };
    if (old) { t.value = old.text; t.rows = old.text.split("\n").length; editingText = old; draw(); setTimeout(() => { t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; t.select(); }, 0); }
    const grab = () => { if (textBox && textBox.el === t) t.focus(); };
    grab(); setTimeout(grab, 0); setTimeout(grab, 150);          // the click that placed it finishes after this: take the keyboard again
    t.addEventListener("input", () => { t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; });
    t.addEventListener("pointerdown", (k2) => k2.stopPropagation());
    t.addEventListener("keydown", (k) => { k.stopPropagation(); if (k.key === "Enter" && !k.shiftKey) { k.preventDefault(); commitText(); } else if (k.key === "Escape") { k.preventDefault(); cancelText(); } });
    // leaving the box keeps what was typed; an empty box stays while the window itself is in the background (it takes the keyboard back after)
    t.addEventListener("blur", () => setTimeout(() => { if (!textBox || textBox.el !== t) return; if (!t.value.trim() && !document.hasFocus()) return; if (document.activeElement !== t) commitText(); }, 160));
    const back = () => { if (textBox && textBox.el === t) setTimeout(grab, 30); else removeEventListener("focus", back); };
    addEventListener("focus", back);
  }
  function cancelText() { if (textBox) { const t = textBox.el; textBox = null; editingText = null; t.remove(); if (cv && base) draw(); } }
  function editText(i) { const o = objs[i]; if (!o || o.type !== "text" || o.locked) return; commitText(); picked = i; const r = cv.getBoundingClientRect(); askText({ x: o.x1, y: o.y1 }, { clientX: r.left + (o.x1 / W()) * r.width, clientY: r.top + (o.y1 / H()) * r.height + 4 }, o); }
  function commitText() {
    if (!textBox) return;
    const { el: t, p, px, old } = textBox; textBox = null; editingText = null;
    const text = t.value.replace(/\s+$/, ""); t.remove();
    if (old) { if (text && text !== old.text) { push(); old.text = text; } draw(); onChange(); return; }
    if (!text) return;
    const o = { type: "text", x1: p.x, y1: p.y, text, px, color, size }; if (defs.bg) o.bg = true; if (defs.alpha < 1) o.alpha = defs.alpha;
    push(); add(o); draw(); onChange();
  }

  return {
    TOOLS, COLORS,
    /** The picture as it is now (with what's drawn), as a JPEG no bigger than maxSide, for Claude to look at. */
    lookJpeg(maxSide) {
      commitText(); const k = Math.min(1, (maxSide || 1568) / Math.max(W(), H())), c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(W() * k)); c.height = Math.max(1, Math.round(H() * k)); const x = c.getContext("2d");
      const keep = picked; picked = -1; draw(); x.drawImage(cv, 0, 0, c.width, c.height); picked = keep; draw();
      return c.toDataURL("image/jpeg", 0.85).split(",")[1];
    },
    /** Blur boxes given in thousandths of the picture's width and height (0-1000), each as its own layer named after what it hides. */
    /** Blurs each box: in thousandths of the picture (x, y, w, h 0..1000), or in the picture's own pixels when b.px is set
        (boxes from Windows' text recognition, already exact: only 2 pixels around them). */
    cover(boxes) {
      commitText(); const list = (boxes || []).filter((b) => b && b.w > 0 && b.h > 0); if (!list.length) return 0;
      push(); const pad = 0.006;
      for (const b of list) {
        const k = b.px ? 1 : 0, kx = k ? 1 : W() / 1000, ky = k ? 1 : H() / 1000, px = k ? 2 : pad * W(), py = k ? 2 : pad * H();
        const x1 = Math.max(0, b.x * kx - px), y1 = Math.max(0, b.y * ky - py), x2 = Math.min(W(), (b.x + b.w) * kx + px), y2 = Math.min(H(), (b.y + b.h) * ky + py);
        const o = add({ type: "blur", x1, y1, x2, y2, color, size: 4 }); if (b.what) o.name = "Hidden: " + String(b.what).slice(0, 40);
      }
      picked = -1; draw(); onChange(); return list.length;
    },
    open(canvas, image, changed) {
      cv = canvas; g = cv.getContext("2d"); onChange = changed || (() => {});
      const c = document.createElement("canvas"); c.width = image.naturalWidth || image.width; c.height = image.naturalHeight || image.height; c.getContext("2d").drawImage(image, 0, 0);
      base = c; objs = []; undo = []; redo = []; picked = -1; dirty = false; drag = null; seq = 1; cancelText();
      if (tool === "crop") cropReset(); else cropBox = null;
      fit(); draw();
      if (!cv.__wired) { cv.__wired = true; cv.addEventListener("pointerdown", start); cv.addEventListener("pointermove", move); cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end); cv.style.touchAction = "none"; }
      onChange();
    },
    setTool(t) { commitText(); tool = t; if (t !== "move") picked = -1; drag = null; if (cv && base) { if (t === "crop") cropReset(); else cropBox = null; } if (cv) { cv.style.cursor = t === "move" ? "default" : t === "text" ? "text" : "crosshair"; draw(); } },
    setColor(c) { color = c; const o = objs[picked]; if (o && !o.locked) { push(); o.color = c; draw(); onChange(); } },
    setSize(s) { size = s; const o = objs[picked]; if (o && !o.locked) { push(); o.size = s; if (o.type === "text") o.px = (14 + s * 8) * unit(); draw(); onChange(); } },
    get tool() { return tool; }, get color() { return color; }, get size() { return size; },
    undo() { commitText(); if (!undo.length) return; redo.push(snap()); restore(undo.pop()); },
    redo() { if (!redo.length) return; undo.push(snap()); restore(redo.pop()); },
    remove() { if (picked < 0 || !objs[picked]) return false; push(); objs.splice(picked, 1); picked = -1; renumber(); draw(); onChange(); return true; },
    /* ---- layers: every shape is one, bottom first ---- */
    layers: () => objs.map((o, i) => ({ i, id: o.id, name: o.name, type: o.type, color: o.color, hidden: !!o.hidden, locked: !!o.locked, picked: i === picked })),
    /** The selected shape (a copy), or null. */
    sel: () => (objs[picked] ? Object.assign({}, objs[picked], { bent: bent(objs[picked]), heads: heads(objs[picked]) }) : null),
    defs: () => Object.assign({}, defs),
    pick(i) { commitText(); picked = objs[i] ? i : -1; draw(); onChange(); },
    hide(i, on) { const o = objs[i]; if (!o) return; push(); o.hidden = on == null ? !o.hidden : !!on; if (!o.hidden) delete o.hidden; draw(); onChange(); },
    hideAll(on) { if (!objs.length) return; push(); for (const o of objs) { if (on) o.hidden = true; else delete o.hidden; } draw(); onChange(); },
    lock(i) { const o = objs[i]; if (!o) return; push(); if (o.locked) delete o.locked; else o.locked = true; draw(); onChange(); },
    rename(i, name) { const o = objs[i]; name = String(name || "").trim().slice(0, 40); if (!o || !name || name === o.name) return; push(); o.name = name; onChange(); },
    /** Moves a layer to another place in the pile (0 = the bottom). */
    order(from, to) { to = Math.max(0, Math.min(objs.length - 1, to)); if (!objs[from] || from === to) return; push(); const sel = objs[picked], o = objs.splice(from, 1)[0]; objs.splice(to, 0, o); picked = objs.indexOf(sel); renumber(); draw(); onChange(); },
    raise(d) { if (picked >= 0) this.order(picked, d === "top" ? objs.length - 1 : d === "bottom" ? 0 : picked + d); },
    duplicate() { const o = objs[picked]; if (!o) return false; push(); const c = JSON.parse(JSON.stringify(o)); delete c.id; delete c.name; delete c.locked; const k = 14 * unit(); shift(c, k, k); if (c.type === "step") c.n = objs.filter((x) => x.type === "step").length + 1; tag(c); objs.splice(picked + 1, 0, c); picked++; draw(); onChange(); return true; },
    removeAt(i) { if (!objs[i]) return; push(); const sel = objs[picked]; objs.splice(i, 1); picked = objs.indexOf(sel); renumber(); draw(); onChange(); },
    /** Arrow keys: the selected shape moves by that many picture pixels. */
    nudge(dx, dy) { const o = objs[picked]; if (!o || o.locked) return false; const now = Date.now(); if (now - (this._n || 0) > 800) push(); this._n = now; shift(o, dx, dy); draw(); onChange(); return true; },
    /** An option of the selected shape (and of the next ones drawn): fill, dash, heads, alpha, bg; "straight" takes the bend out of a line. */
    setProp(k, v) {
      const o = objs[picked];
      if (k in defs && !(k === "heads" && o && o.type === "line" && tool !== "arrow")) defs[k] = v;
      if (o && !o.locked) {
        push();
        if (k === "straight") { delete o.bx; delete o.by; }
        else if (k === "heads") { if (v === (o.type === "arrow" ? "end" : "none")) delete o.heads; else o.heads = v; }
        else if (k === "alpha") { if (v >= 1) delete o.alpha; else o.alpha = v; }
        else if (v) o[k] = v; else delete o[k];
        draw();
      }
      onChange();
    },
    editText() { if (objs[picked] && objs[picked].type === "text") editText(picked); },
    canUndo: () => undo.length > 0, canRedo: () => redo.length > 0, hasPick: () => picked >= 0, isDirty: () => dirty, saved() { dirty = false; },
    size2d: () => (base ? { w: W(), h: H() } : { w: 0, h: 0 }),
    /* for the draft kept while editing: the picture underneath, and the shapes on it */
    state: () => ({ base, objs: JSON.parse(JSON.stringify(objs)) }),
    load(list) {
      list = Array.isArray(list) ? list : [];
      if (list.some((o) => !o.id)) list = list.filter(isCover).concat(list.filter((o) => !isCover(o)));      // from before layers: blur was always underneath
      objs = []; seq = 1; for (const o of list) { objs.push(o); tag(o); }
      picked = -1; dirty = true; draw(); onChange();
    },
    typing: () => !!textBox,
    /** Drops whatever is being drawn or dragged right now (a second finger landed: that is a zoom, not a drawing). */
    cancelDrag() {
      if (!drag) return; const d = drag; drag = null;
      if (d.type === "crop") cropBox = d.from;
      else if (d.type === "move" || d.type === "grip") { if (d.moved && undo.length) { restore(undo.pop()); return; } }
      else if (d.obj) { const i = objs.indexOf(d.obj); if (i >= 0) objs.splice(i, 1); undo.pop(); picked = -1; }
      draw(); onChange();
    },
    cropping: () => tool === "crop" && !!cropBox,
    cropSize: () => (cropBox ? { w: Math.round(cropBox.w), h: Math.round(cropBox.h) } : null),
    /** Make it pretty (12-10): the picture on a background with room around it, rounded corners, a shadow and an
        optional window frame; the drawn layers move with it. o: {pad (0..0.3 of the width), bg (css colour or "g1".."g3"
        or "none"), radius (px), shadow (bool), frame ("none" | "win" | "browser")}. Undo takes it back. */
    pretty(o) {
      commitText(); push();
      const w0 = W(), h0 = H(), u = Math.max(1, Math.round(Math.max(w0, h0) / 700)), pad = Math.round(w0 * Math.max(0, Math.min(0.3, o.pad || 0)));
      const bar = o.frame && o.frame !== "none" ? Math.round(30 * u) : 0, rad = Math.round((o.radius || 0) * u);
      const c = document.createElement("canvas"); c.width = w0 + pad * 2; c.height = h0 + bar + pad * 2; const x = c.getContext("2d");
      const G = { g1: ["#f0c34d", "#c4862a"], g2: ["#58a6ff", "#a371f7"], g3: ["#1f2937", "#0b0d11"], g4: ["#56d364", "#1b7f5a"] };
      if (G[o.bg]) { const gr = x.createLinearGradient(0, 0, c.width, c.height); gr.addColorStop(0, G[o.bg][0]); gr.addColorStop(1, G[o.bg][1]); x.fillStyle = gr; x.fillRect(0, 0, c.width, c.height); }
      else if (o.bg && o.bg !== "none") { x.fillStyle = o.bg; x.fillRect(0, 0, c.width, c.height); }
      const shape = () => { x.beginPath(); if (x.roundRect) x.roundRect(pad, pad, w0, h0 + bar, rad); else x.rect(pad, pad, w0, h0 + bar); };
      if (o.shadow && pad) { x.save(); x.shadowColor = "rgba(0,0,0,.45)"; x.shadowBlur = 30 * u; x.shadowOffsetY = 10 * u; shape(); x.fillStyle = "#000"; x.fill(); x.restore(); }
      x.save(); shape(); x.clip();
      if (bar) {
        x.fillStyle = o.frame === "win" ? "#202226" : "#2b2e35"; x.fillRect(pad, pad, w0, bar);
        if (o.frame === "browser") { ["#ff5f57", "#febc2e", "#28c840"].forEach((col, i) => { x.fillStyle = col; x.beginPath(); x.arc(pad + 16 * u + i * 18 * u, pad + bar / 2, 5.5 * u, 0, Math.PI * 2); x.fill(); }); x.fillStyle = "#3a3e47"; if (x.roundRect) { x.beginPath(); x.roundRect(pad + 80 * u, pad + 7 * u, Math.min(w0 - 100 * u, 420 * u), bar - 14 * u, 8 * u); x.fill(); } }
        else { x.strokeStyle = "#cfd3da"; x.lineWidth = Math.max(1, u); const y = pad + bar / 2, r0 = pad + w0 - 14 * u; x.beginPath(); x.moveTo(r0 - 6 * u, y - 6 * u); x.lineTo(r0 + 6 * u, y + 6 * u); x.moveTo(r0 + 6 * u, y - 6 * u); x.lineTo(r0 - 6 * u, y + 6 * u); x.moveTo(r0 - 52 * u, y - 5 * u); x.rect(r0 - 52 * u, y - 5 * u, 10 * u, 10 * u); x.moveTo(r0 - 96 * u, y); x.lineTo(r0 - 84 * u, y); x.stroke(); }
      }
      x.drawImage(base, pad, pad + bar); x.restore();
      base = c; for (const ob of objs) shift(ob, pad, pad + bar);
      picked = -1; if (cropBox) cropBox = { x: 0, y: 0, w: base.width, h: base.height }; fit(); draw(); onChange(); return true;
    },
    cropApply, cropReset() { if (tool === "crop") { cropReset(); draw(); onChange(); } },
    dataUrl() { commitText(); const p = picked; picked = -1; draw(true); const u = cv.toDataURL("image/png"); picked = p; draw(); return u; },
    blob() { commitText(); const p = picked; picked = -1; draw(true); return new Promise((res) => cv.toBlob((b) => { picked = p; draw(); res(b); }, "image/png")); },
  };
})();
