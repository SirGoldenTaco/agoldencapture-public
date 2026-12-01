# aGoldenCapture

Screenshots, screen recordings and an editor, in the style of ShareX. For Windows and Linux. Everything stays on your
computer: nothing is uploaded.

- **Capture:** a region (drag an area; on Windows, click a window and the selection snaps to it), a set region (the
  same area every time), the active window (Windows), the full screen, or from the clipboard. A magnifier shows the
  exact pixel.
- **Record** the screen or an area as an MP4 video (with the computer's sound if you turn it on), pause and resume it,
  or **Record GIF**: the recording is made into a GIF on your computer.
- **Tools:** pick a colour (copies its code), read a QR code, text from the screen (Windows' own text recognition,
  Windows only), scrolling capture (Windows only).
- **The editor:** crop, arrows, lines, boxes, circles, pen, highlighter, text, numbered steps, blur and pixelate, with
  layers, undo and redo. Then Save, Save as, Copy, or Pin (keeps it on top of everything).
- **The video / GIF editor:** cut a recording into parts, remove or reorder them, crop, size, speed, reverse, with or
  without sound, then save an MP4 or a GIF copy (the original is never changed).
- **History** lists everything captured on this computer, with Drafts for edits you saved to finish later.
- **✨ Claude** (optional, off: Settings → Claude, with your own Claude API key): in the editor, copy the text in a
  picture, translate it, explain it, name it, or **Hide personal info** (blurs names, emails, numbers and faces it finds).
  You pay Anthropic for it, per request.
- **Nothing is switched on at first.** Every switch in Settings starts off, and no hotkey is set: choose yours in
  Settings → Hotkeys (for example `Ctrl+PrintScreen` for a region).
- **Where a screenshot goes:** with every "After a screenshot" switch off, the app's window comes up and the new
  screenshot is under **Latest** and in **History**, marked "not saved", with a **Save** button. One you don't save is
  deleted when the app closes; turn on **Keep it in the captures folder** to keep every one (in the captures folder: C:\Users\<you>\aGolden\aGoldenCapture\Files).

On Windows 11, if a `PrintScreen` hotkey opens Windows' own Snipping Tool, Settings offers to hand the key to
aGoldenCapture (it turns off Settings → Accessibility → Keyboard → "Use the Print screen key to open screen capture").
**Settings → Hotkeys → Take over the Print screen key** (Windows 11, off at first) does that for good: it turns the same
Windows setting off (with `reg.exe`, in your own account's settings) and the plain Print screen key does what you pick
(a region by default). What the setting was is kept and put back when you turn the switch off, and by Reset and
Uninstall. Each time it changes that setting, Windows is told the keyboard settings changed (the same message Windows'
own Settings page sends, from the app's helper program), so Print screen follows right away; if Windows' tool still
opens (or doesn't come back), sign out of Windows and back in once. While aGoldenCapture isn't running, Print screen
does nothing. **Open the Windows setting** under it opens that page of Windows' Settings, to flip or check it yourself.
On Linux, some desktops (most Wayland ones) don't let apps have hotkeys or capture the screen without asking: use the
buttons in the app, or the tray icon.

## Special thanks

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): human brain, testing & ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): human brain, testing & ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): human brain, testing & ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): human brain, testing & ideas

## Preview

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Capture"></a><br><b>Capture</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Settings (everything off, no hotkeys, made-up paths)"></a><br><b>Settings (everything off, no hotkeys, made-up paths)</b></td></tr>
</table>

<sub>The screenshots are the app's own interface made from this code, taken in a preview mode. Paths and files shown are made up (`C:\Users\You\…`).</sub>

## First start

The first time you open it (and once after an update), a short **Start setup** goes through every setting, one screen at a time. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is, and Settings → Start setup → **Run the start setup again** shows it again. **Ask before quitting** (Settings, off) makes the X and Quit ask first.

## The tools

Screenshots need nothing more. **Record GIF** and the **video / GIF editor** use two free tools, listed in
**Settings → Tools** with whether they're found and what they're for:

- **ffmpeg** (needed for those two). On Windows, **Get it** downloads BtbN's ffmpeg build
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)). On Linux, install it with `sudo apt install ffmpeg`.
- **gifski** (optional, the best-looking GIFs; without it ffmpeg makes them). **Get it** (Windows and Linux) downloads
  it from [gifski's GitHub releases](https://github.com/ImageOptim/gifski).

Get it works only when you press it, and only after saying which file, how big, and from where. The file is checked
against the SHA-256 GitHub gives for it first, then put in the shared aGolden tools folder (nothing is installed in the system).
The downloads go into a .downloads folder inside the shared aGolden tools folder, emptied after each one. Every tool also has an **Its website** button.

Tools you get with **Get it** are kept in one folder, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Other aGolden apps use the same folder, so a tool you got in one of them is found by the others: get it once. It is looked in first, then the file you chose, the usual install folders and PATH.

Already have a tool somewhere else? The app also finds it in its usual install folders (newest version first), in the folders of winget, Chocolatey and Scoop, and on your PATH. Or press **Choose a file…** to point at your copy (remembered on this device only; **Forget my choice** undoes it). It never looks in other apps' own folders. If a tool is missing, Record GIF and the editor say which one, instead of failing.

## What works only as administrator

Everything works without administrator rights. As administrator (right-click → Run as administrator, or [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)'s
**Run as administrator** switch on its card), aGoldenCapture can also:

- **Scrolling capture** on windows of programs that run as administrator (Windows blocks the scrolling it sends them
  otherwise).
- **Sorting captures by program**: a program that runs as administrator gets its full name (otherwise its file name).

Screenshots, recordings and hotkeys work the same either way.

## Install

Download the newest file from [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases):

- **Windows:** `aGoldenCapture.exe` (nothing to install).
- **Linux:** `aGoldenCapture.AppImage`: allow it to run as a program (`chmod +x`), then start it.

The app checks for updates only when you ask (Settings → Check for updates), or each time it opens if you turn that on. A new version it finds is installed only when you press Update, unless you turn on **Install right away when I press Check for updates** (Settings → Updates, off at first).

## What it sends over the internet

By itself: nothing. Nothing is loaded from the internet when it opens (the spell checker is off). Your screenshots and
recordings never leave your computer. **Text from the screen** uses Windows' own text recognition and **Read a QR code**
uses a QR reader inside the app: both work on your computer only and never go online (a QR code holding a link only
opens it if you click its notification).

- **✨ Claude** (only if you turn it on, add your key, and use it in the editor): the picture in the editor (made
  smaller) and what you asked go to Anthropic's API with your key.
- **Get it** (only when you press it and say yes): asks that tool's GitHub release page (api.github.com) for the newest
  version, then downloads that one file.
- **Check for updates:** asks this repository's Releases page for the newest version.
- **Its website:** opens the tool's website in your browser, only when you click it.

## Where your files go

Your captures go in your own Windows account's folder, `C:\Users\<you>\aGolden\aGoldenCapture\Files` (Linux: `~/aGolden/aGoldenCapture/Files`), made when the first one is saved. Only your account can open it, so each account on a shared PC has its own. A folder an earlier version used that still holds files keeps being used (nothing moves by itself). **Settings → Files → Change…** picks another folder; **Use the default** goes back. When you change it, the app asks whether to move what's already saved: only the captures it saved there (the ones in its History) move; anything else in that folder stays, and if there's nothing of its own, nothing is asked. Settings → **This app's folder** → **Open** shows where the app itself is.

## What it writes on your computer

Your captures in C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux: ~/aGolden/aGoldenCapture/Files; or the folder you choose; screenshots only when **Keep it in the captures
folder** is on); in the app's own settings folder: its settings, the history list, drafts of unfinished edits, your
Claude API key (only if you add one), the tools you get with Get it, and where the tools you chose with Choose a file… are; while a GIF or an edit is being made, a
temporary folder of its own, deleted when it's done; tool downloads in a .downloads folder inside the shared aGolden tools folder (emptied after each one).

**Changes to Windows (Windows 11, only with Settings → Hotkeys → Take over the Print screen key on):** one value in your own account's settings, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, set to 0 with Windows' own `reg.exe`. What it was before is kept and put back when you turn the switch off, and by Reset and Uninstall. If you delete the app by hand while the switch is on, turn it off first, or set that value back yourself (Windows Settings → Accessibility → Keyboard → *Use the Print screen key to open screen capture*).

**Programs it starts (new):** `reg.exe` (only for that switch: reads, sets or removes that one value). Its own helper also tells Windows that setting changed, so Print screen follows right away.

## Checking it yourself

- **The code:** everything the app runs is in this repo (`desktop/` and `web/`).
- **Built by GitHub:** every release is made by GitHub Actions from this code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), on GitHub's own machines (Windows and Linux); nothing is uploaded by hand. Each release names the commit and links to the exact build.
- **Signed attestations:** GitHub signs a record of which build made each file. With the [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```
- **SHA-256 and VirusTotal:** every release lists each file's SHA-256 and links its VirusTotal scan (about 70 antivirus engines).
- **No log server:** the app has no address to send logs or reports to.

## Removing it

> ⚠️ **Reset the app** and **Uninstall and delete its settings** can't be undone: they delete your capture **history**, drafts of unfinished edits and its settings (the captures you saved stay). Plain **Uninstall** keeps them, so you get them back if you install the app again.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app asks once more and shows what will be deleted; nothing happens unless you say Yes. **Reset the app** deletes its settings and opens it again; **Uninstall** removes the app's own file (or, in an unzipped copy, only the files on its own list that are still exactly as built: same name, size and SHA-256), its Start menu shortcuts and starting with Windows; **Uninstall and delete its settings** does both. Folders go only if nothing else is left in them. One plain, visible command window does what only works once the app has closed. Files you saved with it always stay.

**By hand:**

**Windows:** Close it (also from the tray) and delete `aGoldenCapture.exe`, then `%APPDATA%\aGoldenCapture` and, if you want, your captures in `C:\Users\<you>\aGolden\aGoldenCapture\Files`. Tools you got with *Get it* are in `%LOCALAPPDATA%\aGolden tools` (other aGolden apps use them too: delete it only if none needs them).

**Linux:** Close it and delete `aGoldenCapture.AppImage`, then `~/.config/aGoldenCapture` and, if you want, `~/.local/share/aGolden tools`.

## Licences

ffmpeg and gifski aren't part of the app: you get them yourself, from their own makers, under their own licences
(ffmpeg: GPL in BtbN's builds; gifski: AGPL-3.0). A tool's licence file is kept next to it in the app's folder when its
download has one.

## What changed

See [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, see [LICENSE](LICENSE) (ffmpeg and gifski have their own, above). A hobby project, provided as is, without warranty.
