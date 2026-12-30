<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCapture" width="100%"></p>

# aGoldenCapture

Screenshots, screen recordings and an editor, in the style of ShareX. For Windows and Linux. Everything stays on your
computer: nothing is uploaded.

- **Capture:** a region (drag an area; on Windows, click a window and the selection snaps to it), a set region (the
  same area every time), the active window (Windows), the full screen, or from the clipboard. A magnifier shows the
  exact pixel.
- **Record** the screen or an area as an MP4 video (with the computer's sound if you turn it on), pause and resume it,
  or **Record GIF**: the recording is made into a GIF on your computer.
- **Keep aGoldenCapture out of captures** (Settings → Recording, off at first): like OBS, the window stays open but never
  shows up in screenshots or recordings, also not in other apps' captures or screen shares. This version turns it off once when it first opens, also if you had it on.
- **Tools:** pick a colour (copies its code), read a QR code, text from the screen (Windows' own text recognition,
  Windows only).
- **The editor:** crop, arrows, lines, boxes, circles, pen, highlighter, text, numbered steps, blur and pixelate, with
  layers, undo and redo. Then Save, Save as, Copy, or Pin (keeps it on top of everything).
- **The video / GIF editor:** cut a recording into parts, remove or reorder them, crop, size, speed, reverse, with or
  without sound, then save an MP4 or a GIF copy (the original is never changed).
- **History** lists everything captured on this computer, with Drafts for edits you saved to finish later. **Search the words in my screenshots** (Windows, off): Windows' own text recognition reads each picture once, on this computer, so History's search finds them by what they show.
- **Scrolling capture (Windows):** pick an area, press Start, and the app turns the mouse wheel over it by itself and joins the views into one tall picture (it never sends keys or clicks).
- **Full screen:** all screens in one picture, or the monitor you pick (or the one the mouse is on).
- **Recordings:** your microphone (mixed with the computer's sound) and your webcam in a round bubble, both off; move and resize the recording zone.
- **Make it pretty** (a background, room around it, rounded corners, a shadow, a frame) and **Point out** (a spotlight, a magnifier) in the editor.
- **Full page (Brave and other Chromium browsers, off):** a browser extension draws a whole web page and hands it to the app. Settings → Browser extension (Full page) → **Let the browser extension hand pages to the app** starts off; on, the app writes the extension into `C:\Users\<you>\aGolden\aGoldenCapture\extension` and listens on this computer only (`127.0.0.1`, ports 47613–47616 or a free one), taking a picture only from the extension with the key the app gave it. You load it yourself (brave://extensions → Developer mode → Load unpacked).
- **Backup (optional, off):** copies of this app's settings in the places you pick: a folder (OneDrive, Google Drive and Dropbox folders work too), a USB key, or WebDAV / Nextcloud (an address you type). Your keys go in a copy only when you lock it with a password (AES-256-GCM).
- **Settings → Logs:** the app keeps a short list of its own errors on this computer only (`Settings\logs\errors.txt`, at most 512 KB); nothing is sent. **Export my logs** saves a copy with your user name, this computer's name, your home folder, email and internet addresses and keys taken out, and shows it before you save it.
- **✨ AI (optional, off: Settings → AI/Internet starts at Off).** In the editor: copy the text in a picture, translate it, explain it, name it, or **Hide personal info** (blurs names, emails, numbers and faces it finds). Who answers is your pick: **Claude** (your own key, `api.anthropic.com`), **OpenRouter** (your own key, `openrouter.ai`; free models are run by providers that may keep what you send, and the card says so), **Other service** (any OpenAI-compatible address and key you type) or **On this PC** (Ollama at `127.0.0.1:11434`: nothing leaves your computer). Each card says where it goes and what is sent.
- **AI stays out of sight until you want it.** Settings → **Show AI features** starts off: until you turn it on, nothing about AI shows anywhere in the app, every AI setting is off, and nothing is ever sent to an AI.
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
**Settings → Hotkeys → Reset the capture keys** is for when a capture key does nothing any more: it stops a capture
that got stuck (never a recording in progress) and takes the keys again, without closing the app. The app also does
this by itself: when a capture key is pressed and a capture has been stuck for 20 seconds (no picker on screen, no
recording), the stuck one is dropped and the new capture starts; a key it couldn't take is
asked for again every 15 seconds. An open picker or a recording is never cut short by this. Nothing is saved or sent by either.
On Linux, some desktops (most Wayland ones) don't let apps have hotkeys or capture the screen without asking: use the
buttons in the app, or the tray icon.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. All but English were translated with a local AI model and then
checked: a few lines may stay in English or read a little stiffly. Corrections welcome (open an issue).

The app opens in your device's language when it has it, in English otherwise. **Settings → Language** changes it any
time: a menu you can fold, with a search box, each language written in its own name. Every text is in the app itself
(`web/lang/`): nothing is translated online and nothing is downloaded.

## Special thanks

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): human brain, testing & ideas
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

## Don't run it as administrator

aGoldenCapture needs no administrator rights, and [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) no longer offers to open it as administrator. If you open it
that way yourself (right-click → Run as administrator), **recording a video or a GIF does not work**: Windows refuses
to hand the screen to the recorder of a program that runs as administrator (a limit of the engine the app is built on;
screenshots are not affected). The app says so when it happens: close it, open it the normal way, and record again.
When captures are sorted by program, a program that itself runs as administrator is named by its file name.

## Install

Download the newest file from [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases):

- **Windows:** `aGoldenCapture.exe` (nothing to install).
- **Linux:** `aGoldenCapture.AppImage`: allow it to run as a program (`chmod +x`), then start it.

The app checks for updates only when you ask (Settings → Check for updates), or each time it opens if you turn that on. A new version it finds is installed only when you press Update, unless you turn on **Install right away when I press Check for updates** (Settings → Updates, off at first).

The .exe and the AppImage run from any folder you put them in, and you can move them any time: what the app keeps is in
its own folder (see [Where it keeps things](#where-it-keeps-things)), never next to it.

## What it sends over the internet

By itself: nothing. Nothing is loaded from the internet when it opens (the spell checker is off). Your screenshots and
recordings never leave your computer. **Text from the screen** uses Windows' own text recognition and **Read a QR code**
uses a QR reader inside the app: both work on your computer only and never go online (a QR code holding a link only
opens it if you click its notification).

- **✨ AI** (only if you pick one, add its key, and use it in the editor): the picture in the editor (made smaller) and what you asked go to the AI you picked: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), the address you typed (Other service), or nowhere off this computer (On this PC, `127.0.0.1:11434`). **Test** and **Refresh** ask that service for its list of models.
- **Backup to WebDAV / Nextcloud (only if you add that place):** the settings copy goes to the address you typed, with the user name and app password you gave.
- **Full page:** not the internet: with its switch on, the app listens on `127.0.0.1` for the extension in your own browser, on this computer only.
- **Get it** (only when you press it and say yes): asks that tool's GitHub release page (api.github.com) for the newest
  version, then downloads that one file.
- **Check for updates:** asks this repository's Releases page for the newest version.
- **Its website:** opens the tool's website in your browser, only when you click it.
- **The aGoldenHub card and bar** (Settings → aGoldenHub): the card shows one of the other public aGolden apps, with a link to
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (off at first) adds a bar that goes through them. Both are
  plain links: nothing is loaded or sent until you click one.

## Where it keeps things

- **Windows:** everything the app keeps is in one folder of your own Windows account, `C:\Users\<you>\aGolden\aGoldenCapture`:
  `Settings` (its settings, the history list, drafts of unfinished edits, your AI keys if you add any, its error list in `logs`, backup copies kept on this computer), `extension` (only with the Full page switch on), `Files` (your captures, unless you pick another folder in Settings → Files) and, if the app needs a helper program, `bin` (checked against its
  SHA-256 before every start; nothing is run from a temporary folder). Only your account can open it, so each account
  on a shared PC has its own.
- **Linux:** the same, in `~/aGolden/aGoldenCapture`.
- **The .exe (or AppImage) can sit in any folder** and you can move it any time: nothing depends on where it is. It never
  moves by itself.
- **Coming from an earlier version:** its settings are moved here once from `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`);
  the old folder is removed only after the copy is checked. A files folder an earlier version used that still holds
  files keeps being used (nothing moves by itself). **Settings → Files** then shows that folder as *(older default, still
  in use)* with a **Move to the aGolden folder** button: it asks whether to move the captures the app saved there
  (**Move them** / **Leave them where they are**; anything else in that folder stays), and new captures then go to `Files`.
- **Keys (your AI keys) are kept encrypted:** on Windows with Windows' own protection for your account (DPAPI), on Linux in the
  system keyring (without a keyring: only while the app runs, so you enter it again next time).
  One an earlier version kept in plain text is encrypted the first time it's read.

**Settings → Files → Change…** picks another folder; **Use the default** goes back. When you change it, the app asks whether to move what's already saved: only the captures it saved there (the ones in its History) move; anything else in that folder stays, and if there's nothing of its own, nothing is asked. Settings → **This app's folder** → **Open** shows where the app itself is.

## What it writes on your computer

While the app runs, it looks about twice a second for two small note files in its own `Settings` folder: `quit.txt`, left by [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) before it updates, uninstalls or closes the app, or by a second copy of this app when you choose its **Force close** (the open copy then quits the normal way), and `raise.txt`, left by aGoldenHub when you click the app there while it is already open (it comes to the front). The app deletes the note and reads nothing from it; it also deletes a leftover one when it starts. Nothing goes online.

Your captures in C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux: ~/aGolden/aGoldenCapture/Files; or the folder you choose; screenshots only when **Keep it in the captures
folder** is on); in its `Settings` folder: its settings, the history list, drafts of unfinished edits, your
AI keys (only if you add any), its error list (`logs\errors.txt`), and where the tools you chose with Choose a file… are; while a GIF or an edit is being made, a
temporary folder of its own, deleted when it's done; tool downloads in a .downloads folder inside the shared aGolden tools folder (emptied after each one).

**Changes to Windows (Windows 11, only with Settings → Hotkeys → Take over the Print screen key on):** one value in your own account's settings, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, set to 0 with Windows' own `reg.exe`. What it was before is kept and put back when you turn the switch off, and by Reset and Uninstall. If you delete the app by hand while the switch is on, turn it off first, or set that value back yourself (Windows Settings → Accessibility → Keyboard → *Use the Print screen key to open screen capture*).

**Programs it starts (new):** `reg.exe` (only for that switch: reads, sets or removes that one value). Its own helper also tells Windows that setting changed, so Print screen follows right away.

## Pop-ups and command windows

Every question and message is the app's own pop-up, in its own look. A command window shows only in two cases, and an
in-app pop-up says so first, with what it does: while an update installs (**Update to v…**, **Force update**, or
**Install right away when I press Check for updates**: Windows' own command prompt waits for the app to close, puts the
new version in place of the old .exe, opens the app again and closes itself), and for **Reset the app** / **Uninstall**
in the Danger zone (it finishes the job once the app has closed).

**Force close** (offered when you open a second copy while one is already open): if the open copy runs as administrator and Windows refuses to close it, a pop-up says so and asks first. Only after **Yes** does the app start Windows PowerShell once, without a window, to ask Windows for administrator rights (Windows shows its own question) and close that copy; nothing else is run. **No** leaves everything as it is.

The **Quit …?** question (shown when **Ask before quitting** is on) has a **Don't ask again** box: ticking it and pressing **Quit** turns **Ask before quitting** off, and Settings turns it back on. No other pop-up has such a box; the Danger zone and anything that moves or deletes files ask every time.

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

> ⚠️ **Reset the app** and **Uninstall** can't be undone: they delete your capture history, drafts of unfinished edits and its settings, with your Claude API key. **Files you saved stay** unless you tick the box below.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app
asks once more and shows exactly what goes and what stays; nothing happens unless you say Yes.

- **Reset the app** empties its `Settings` folder and opens it again.
- **Uninstall** removes its `Settings` and `bin`, its shortcuts and starting with Windows (Linux: at sign-in), then tells you
  where the .exe is (it is deleted too only when it sits inside the app's folder; otherwise delete it yourself).
  **Captures you saved stay**, unless you tick **Also delete my saved files (N files, X MB)** (unticked at first). A folder you
  picked yourself always stays. The app's folder goes only if nothing is left in it.
- Both first put back Windows' *Use the Print screen key to open screen capture* setting if the app changed it.

**By hand:**

**Windows:** Close it (also from the tray) and delete `aGoldenCapture.exe` wherever you put it, then `C:\Users\<you>\aGolden\aGoldenCapture`
(its `Files` folder holds what you saved: keep it if you want it). If you turned on *Start with Windows*, turn it off first. If you turned on *Take over the Print screen key*, turn it off first too. Tools you got with *Get it* are in `%LOCALAPPDATA%\aGolden tools` (other aGolden apps use them too: delete it only if none needs them).

**Linux:** Close it (also from the tray) and delete `aGoldenCapture.AppImage`, then `~/aGolden/aGoldenCapture`. If you turned on *Start when I sign in*,
turn it off first (or delete its file in `~/.config/autostart`). A key kept in your system keyring stays there until you remove
it with your desktop's keyring app. Tools are in `~/.local/share/aGolden tools`.

## Licences

ffmpeg and gifski aren't part of the app: you get them yourself, from their own makers, under their own licences
(ffmpeg: GPL in BtbN's builds; gifski: AGPL-3.0). A tool's licence file is kept next to it in the app's folder when its
download has one.

## What changed

See [CHANGELOG.md](CHANGELOG.md). In the app: **Settings → Suggest or report a bug** (it opens this page; the app itself sends nothing).

## Licence

MIT, see [LICENSE](LICENSE) (ffmpeg and gifski have their own, above). A hobby project, provided as is, without warranty.
