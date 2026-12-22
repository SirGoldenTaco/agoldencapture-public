/* aGoldenCapture – Full page (owner 12-10).
   The browser draws the whole page once, top to bottom, through its own developer tools (the same "Capture full size
   screenshot" as in DevTools), so nothing scrolls on the screen. The picture goes straight to aGoldenCapture on this
   computer (127.0.0.1, with the key the app wrote next to this file): nothing is sent anywhere else and nothing lands
   in Downloads. While it works, the browser shows its own "started debugging this browser" bar for a moment. */
importScripts("config.js");
const MAX_H = 30000;                    // CSS pixels: longer pages are cut there (the picture would be too big to open)
const STEP = 8000;                      // drawn in pieces this tall, then put together

const note = (title, message) => chrome.notifications.create({ type: "basic", iconUrl: "icon128.png", title, message });
const send = (target, method, params) => chrome.debugger.sendCommand(target, method, params || {});

async function fullPage(tab) {
  if (!tab || !/^https?:|^file:/.test(tab.url || "")) { note("Can't capture this page", "The browser doesn't let extensions capture its own pages (settings, the new tab page, the extension store)."); return; }
  if (!self.AGCAP.port || !self.AGCAP.token) { note("aGoldenCapture isn't set up yet", "Open aGoldenCapture once: it writes its address into this extension's folder. Then reload the extension (brave://extensions)."); return; }
  const target = { tabId: tab.id };
  try { await chrome.debugger.attach(target, "1.3"); }
  catch (e) { note("Can't capture this page", String(e && e.message || e)); return; }
  try {
    // pictures that only load when scrolled to: the page is walked through once, out of sight, then back to the top
    await send(target, "Runtime.evaluate", { awaitPromise: true, expression: `(async()=>{const y0=scrollY,h=Math.min(document.documentElement.scrollHeight,${MAX_H});for(let y=0;y<h;y+=innerHeight){scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}scrollTo(0,y0);await new Promise(r=>setTimeout(r,300));})()` });
    const m = await send(target, "Page.getLayoutMetrics");
    const size = m.cssContentSize || m.contentSize, W = Math.ceil(size.width), Hfull = Math.ceil(size.height), H = Math.min(Hfull, MAX_H);
    const dpr = (m.cssVisualViewport && m.visualViewport && m.visualViewport.clientWidth) ? Math.max(1, Math.min(2, m.visualViewport.clientWidth / m.cssVisualViewport.clientWidth)) : 1;
    const pieces = [];
    for (let y = 0; y < H; y += STEP) {
      const h = Math.min(STEP, H - y);
      const r = await send(target, "Page.captureScreenshot", { format: "png", captureBeyondViewport: true, fromSurface: true, clip: { x: 0, y, width: W, height: h, scale: 1 } });
      pieces.push({ y, h, data: r.data });
    }
    let blob;
    if (pieces.length === 1) blob = await (await fetch("data:image/png;base64," + pieces[0].data)).blob();
    else {
      const bmps = await Promise.all(pieces.map(async (p) => createImageBitmap(await (await fetch("data:image/png;base64," + p.data)).blob())));
      const k = bmps[0].width / W, c = new OffscreenCanvas(Math.round(W * k), Math.round(H * k)), g = c.getContext("2d");
      bmps.forEach((b, i) => g.drawImage(b, 0, Math.round(pieces[i].y * k)));
      blob = await c.convertToBlob({ type: "image/png" });
    }
    const name = (tab.title || "Page").replace(/[^\w\- .]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 60) || "Page";
    let r;
    try { r = await fetch("http://127.0.0.1:" + self.AGCAP.port + "/fullpage?name=" + encodeURIComponent(name) + "&cut=" + (Hfull > MAX_H ? 1 : 0) + "&dpr=" + dpr, { method: "POST", headers: { "X-Token": self.AGCAP.token, "Content-Type": "image/png" }, body: blob }); }
    catch (e) { note("aGoldenCapture isn't running", "Open aGoldenCapture (it can stay in the tray), then try again."); return; }
    if (!r.ok) { let t = ""; try { t = (await r.json()).error; } catch (e) {} note("aGoldenCapture didn't take it", t || ("Error " + r.status)); return; }
    if (Hfull > MAX_H) note("Captured the top of the page", "The page is very long: the first " + MAX_H.toLocaleString() + " pixels were captured.");
  } catch (e) { note("The page couldn't be captured", String(e && e.message || e)); }
  finally { try { await chrome.debugger.detach(target); } catch (e) {} }
}

chrome.action.onClicked.addListener((tab) => fullPage(tab));
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({ id: "full", title: "Capture the whole page (aGoldenCapture)", contexts: ["page", "image", "link", "selection"] });
});
chrome.contextMenus.onClicked.addListener((info, tab) => { if (info.menuItemId === "full") fullPage(tab); });
