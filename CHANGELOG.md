# What changed in aGoldenCapture

Newest first. Each release on GitHub also lists the files changed since the one before.

## 1.10.0

- **New window (Windows and Linux).** The app draws its own window now: the name, the menu and the window buttons hang from the frame, in place of the plain title bar. Moving it, resizing it and dragging it to an edge of the screen work as before. The one difference on Windows 11: resting the mouse on the maximize button no longer shows its layout choices; **Win + Z** still does.
- **New: Motion** (**Settings → Display → Motion**): Full, Calm or Off. Buttons light up as the mouse comes near, pages slide the way you go, and pop-ups open from the button you pressed. It starts **Off**, and stays off while your system's own animations are off.
- **New: Settings → Suggest or report a bug.** Two buttons open this app's page on GitHub in your browser, with the app's version and your system filled in. You write and send it yourself; the app sends nothing.
- **A new version opens as the new version (Windows),** also when an older one is still open. Before, it started the old one again; now the app asks to close the older one first, and says which version is open.
- **Fixed (Windows): the taskbar icon no longer goes blank after an update.** Windows took the icon from a Start menu entry that pointed at the old version's temporary folder. The entry now follows the .exe you keep, and starts the app again when you click it.
- **Windows' firewall keeps its answer after an update** (from this version on): every version unpacks to the same folder, so it's asked at most once more.
- **Backup:** one button per copy; Bring back shows first what would change. With WebDAV / Nextcloud, your computers list each other's copies, and only the number of copies you chose is kept there.
- **Easier to read:** in the Light theme every button can be read, and the main button of a pop-up is gold in every theme. Messages at the bottom sit above the "Get aGoldenHub" bar when you turn that bar on (it covered half of them).
- **Settings say things once:** doubled rows, buttons and lines are gone. A few lines that were still in English are translated.
- **Clean-up:** code nothing used any more is gone.

No new internet connections, and every new setting starts off.

## 1.9

- **New: Scrolling capture (Windows).** Pick an area, press **Start**: the app turns the mouse wheel over it by itself and joins each new view under the last one into one tall picture. A header or a bottom bar that stays put is kept once. It turns the wheel only; it never sends keys or clicks.
- **New: Full page, with a browser extension (Brave and other Chromium browsers), off.** Settings → **Browser extension (Full page)** → **Let the browser extension hand pages to the app** starts off: until you turn it on, nothing listens and no extension files are written. On: the app writes the extension into `C:\Users\<you>\aGolden\aGoldenCapture\extension` and listens on this computer only (127.0.0.1), taking a picture only from the extension with the key the app gave it. You load the extension yourself (brave://extensions → Developer mode → Load unpacked); the browser draws the whole page and hands the picture to the app. Nothing goes online.
- **New: Full screen, your way.** Settings and the tray can capture **all screens in one picture** (each screen at its real place, so mixed scaling isn't stretched) or pick **which monitor** (or the one the mouse is on).
- **New: recordings.** **Record my microphone too** (mixed with the computer's sound when that is on) and **Put my webcam in a round bubble** (bottom right, mirrored), both off. A sound switch on the recording bar. The recording zone moves (✥) and resizes by its sides and corners, and shows its size while you drag. Videos get a preview picture in **Latest** and **History**.
- **New in the editor:** **Make it pretty** (a background, room around it, rounded corners, a shadow that starts off, a frame), and **Point out** (a spotlight and a magnifier). Press a picture preview to see it bigger.
- **New: Search the words in my screenshots (Windows), off.** Windows' own text recognition reads each picture once, in the background, on this computer; History's search box then finds them by what they show. Nothing goes online.
- **New: per hotkey,** a different "After a screenshot" for one kind of capture (for example: only copy).
- **New: AI choices (Settings → AI/Internet), starting at Off.** Who answers the ✨ buttons is your pick: **Claude** (your own key, api.anthropic.com), **OpenRouter** (your own key, openrouter.ai; free models are run by providers that may keep what you send, and the card says so), **Other service** (any OpenAI-compatible address and key you type) or **On this PC (Ollama**, 127.0.0.1:11434: nothing leaves your computer). Each card says where it goes and what is sent. Settings → **Show AI features** still starts off.
- **New: Backup, off.** Copies of this app's settings in the places you pick: a folder (OneDrive, Google Drive and Dropbox folders work too), a USB key, or WebDAV / Nextcloud (an address you type). Your keys go in a copy only when you lock it with a password (AES-256-GCM).
- **New: Settings → Logs.** The app keeps a short list of its own errors on this computer only (`Settings\logs\errors.txt`, at most 512 KB); nothing is sent. **Export my logs** saves a copy with your user name, this computer's name, your home folder, email and internet addresses and keys taken out, and shows it before you save it.
- **Big text:** text size is the window's real zoom now; the top row stays one row (the app's own things shorten first), and pop-ups and Settings stay inside the window. Settings search also finds near matches.
- **Fixed:** saving a capture or an edit tries again when Windows refuses for a moment (else the edit is saved as a new file); **Text from the screen** no longer fails with "unknown error, open"; the crop magnifier sits beside the picture, not on it.
- **The "Made with" hint** now says "pictures and texts you copy or share": this app uploads nothing.
- **Languages:** many messages, tooltips and settings that still showed in English are now translated in all 14 other languages (with a local AI model, then checked).

No new internet connections that start by themselves, and every new setting starts off.

## 1.8

- **New: "Made with" link, off.** A tick box **Add a "Made with" link** next to Copy in the editor. Ticked: a picture you copy, save or share from the editor gets a small dark box in its bottom-right corner: "Made with aGoldenCapture · github.com/SirGoldenTaco/agoldencapture-public".
- **Languages:** the app now shows itself in 15 languages. It opens in your device's language when it has it, in English otherwise; Settings → Language changes it. Translated with a local AI model and checked; nothing is translated online.
- **Force close asks first:** if you open a second copy and choose Force close while the open copy runs as administrator, a pop-up now says Windows PowerShell would be started once, without a window, to ask Windows for administrator rights, and does it only after **Yes**. Since version 1.7 this step ran without that pop-up (Windows' own administrator prompt still asked first), and the page didn't mention it; the page now does.
- **Top row:** a thin line now sits after the platform name (Windows, Linux…), so the platform isn't taken for a tab. It stays halfway between the name and the first tab, also with bigger text.
- **Fixed: Settings could flicker.** Settings kept redrawing itself: the app rewrote its name and version in the top-left corner after every change on the page, and the rolling aGoldenHub line woke the Settings sections every few seconds. Both now happen only when something really changes, so Settings stays still.

No new internet connections, and every setting stays off.

## 1.7

- **Removed: the scrolling capture.** Its results came out messy (parts doubled or cut where the page moved), so it is gone rather than left half-working: its button, its hotkey, its tray entry, its Print screen choice and its code (including the helper's mouse-wheel command). Region, window and full-screen captures and recordings are unchanged.
- **New: Settings → Hotkeys → "Reset the capture keys".** It stops a capture that is stuck and takes the capture keys again, without closing the app.
- **The capture keys recover by themselves.** A capture that never ended no longer blocks every key until a restart: Windows' screen picture and the selection screen now have time limits, and when a capture key is pressed while a capture has been stuck for 20 seconds, that capture is dropped. A key another program held (or Windows, right after sign-in) is asked for again every 15 seconds until it is free.
- **Don't run it as administrator.** Recording a video or GIF doesn't work when the app runs as administrator (Windows refuses the screen). [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) no longer offers to open it as administrator, and when a recording is refused that way the app says so and what to do.
- **Recording: when Windows refuses the screen the first way, the app tries two others** before giving up. With sound, the screen-share way is tried first (the old way gave a silent sound track on some PCs).
- **A capture or recording that fails says why in the app's own window too.** With Windows' notifications off, it used to seem to do nothing.
- **Region capture: a monitor Windows didn't hand over in time is asked for once more.** If it is still left out, the app names it (it used to get no selection screen, silently).
- **The selection screen is put on top again when it shows,** and brought forward again if it gets no mouse (another window was in front).
- **Fixed: "Couldn't unpack it" after Settings → Tools → Get it.** The app called Windows' unpacker by its short name; it now calls Windows' own `tar.exe` in `System32` by its full path, and if that fails, tries Windows PowerShell's `Expand-Archive`. Both are part of Windows and run hidden.
- **A failed unpack now says why:** what each unpacker answered, and where the downloaded file is kept, so you can unpack it yourself and use **Choose a file…**. This message is in English only for now.
- **Get it (Settings → Tools): when GitHub's hourly limit is reached,** the message says so plainly, with the time to try again.
- **An open copy can be brought to the front** (a `raise.txt` note from [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) in this app's own settings folder), also from the tray and when it runs as administrator, without starting a second copy. Nothing is read from the note and nothing goes online.
- **New layout: nothing folds any more.** Every group of Settings and every card with a title is always open: no fold arrows, no Expand all / Collapse all. Two things stay folded on purpose: the Danger zone and the language list. Cards sit in columns, as many as fit (one on a narrow window, up to four on a wide one, never more columns than cards), and Settings uses the same columns, with its search box. Text and search boxes now have the app's own look instead of the system's. The start setup is one column on a wide window, and the aGoldenHub bar stays hidden while the start setup is open.
- **New: Settings → Show AI features (off at first).** Until you turn it on, nothing about AI shows anywhere in the app, every AI setting is off and nothing is sent to an AI; the start setup shows only this switch.
- **The app can be asked to close itself.** When [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) updates, uninstalls or closes this app while it is open, it leaves a small note file (`quit.txt`) in this app's own `Settings` folder; the app sees it within half a second, deletes it and quits the normal way. **Force close**, when you open a second copy, uses the same note first, so it also works when the open copy runs as administrator. Nothing is read from the note and nothing goes online.
- **Update checks no longer count against GitHub's hourly limit.** The newest version is read from where this repo's plain "newest release" address on `github.com` points, and the download uses the file's plain link (before: `api.github.com`). If GitHub ever answers "too many", the app tells you the time to try again.
- **Removed:** unused code: the error-log calls, and code that handled the names of the developer's own copies of the apps. None of it did anything in this public copy.

No new internet connections (the update check now asks `github.com` instead of `api.github.com`), and every setting stays off.

## 1.6

- **The app uses the window's whole width** and adapts when you resize it, on every tab. Settings shows its cards in two or three columns on a wide window and in one on a narrow one.
- **Pop-ups are easier to read:** a line under the app's name, a bigger title and bigger buttons; files and folders are shown in their own boxes; a short text no longer gets a scroll bar.
- **Fixed: an empty tick box in pop-ups** that have no tick box.
- **The Quit question has a tick box: Don't ask again.** Ticking it and pressing Quit turns **Ask before quitting** off; Settings turns it back on. No other pop-up has it.
- **Fixed: Settings could show a group meant for another device** (a phone-only group on the PC).
- **Fixed: messages in the video editor stayed hidden after a clip was opened,** so **Save a copy** and **Save & copy link** showed no progress and no error and seemed to do nothing.
- **Settings → Files:** when an older default folder still holds files and is in use, it is named as such, with a **Move to the aGolden folder** button. It asks before moving, and only the captures the app saved there move.

No new internet connections, and every setting stays off.

## 1.5

- **Changed: everything the app keeps is in one folder,** `C:\Users\<you>\aGolden\aGoldenCapture` (Linux `~/aGolden/aGoldenCapture`): `Settings`, `Files` and, if it needs one, its helper program in `bin` (checked against its SHA-256 before every start). Your settings are moved there once from `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`); the old folder is removed only after the copy is checked.
- **Changed:** the .exe and the AppImage run from any folder, and you can move them any time; the app never moves itself.
- **Changed: your Claude API key is kept encrypted** (Windows: DPAPI; Linux: the system keyring, or only while the app runs if there's none). One kept in plain text by an earlier version is encrypted the first time it's read.
- **Changed: Danger zone.** **Uninstall** now also removes the app's settings, and **keeps your saved files** unless you tick **Also delete my saved files (N files, X MB)** (unticked). **Reset the app** empties only its settings. A folder you picked yourself always stays.
- **Changed:** every pop-up is the app's own, in its look. A command window (while an update installs, or for Reset / Uninstall) is announced first by a pop-up saying what it does.
- **New: Settings → aGoldenHub:** a card showing one of the other public aGolden apps, with a link to [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), and **Show the aGoldenHub bar at the bottom of the app** (off). Plain links: nothing is loaded or sent.
- **Changed: Settings** is one panel with a card per group; each group's title folds it (remembered on this device).
- **Fixed:** opening the app right after closing it no longer says it's already open: it waits a few seconds and opens.
- **Changed:** **Keep aGoldenCapture out of captures** is turned off once when this version first opens, also if you had it on: turn it back on in Settings → Recording if you want it (it then stays).
- **Fixed:** the start setup's Hotkeys and Files screens were empty until Settings had been opened once.

No new internet connections, and every setting stays off (the new aGoldenHub bar too).

## 1.4

- **Fixed:** the Claude features stopped working with the newest Claude models (an error saying "tool_choice: type tool and any are not supported for this model"). They work again; nothing more about you is sent.
- **Changed:** when there's only one file to move, the question says "Move it" / "Leave it where it is".

## 1.3

- **⚠ Fixed: changing the files folder could move files that weren't the app's.** In 1.2, after you had picked a folder of your own in Settings → Files, changing the folder again offered to move **every** file in that folder, not only this app's. If you pressed **Move them**, those files were moved (never deleted) into the folder you switched to: look there to put them back. Now only the captures the app saved there (the ones in its History) move; anything else in a folder you picked stays, and if there's nothing of its own, nothing is asked.
- **New: Settings → Hotkeys → Take over the Print screen key** (Windows 11, **off**): turns off Windows' *Use the Print screen key to open screen capture* (one value in your own account, set with Windows' `reg.exe`; what it was is kept and put back when you turn the switch off, and by Reset and Uninstall), and the plain Print screen key does what you pick (a region by default). Windows is told right away. **Open the Windows setting** opens that page of Windows' Settings.
- **New:** Settings → Files → **Use the default** (shown when you picked a folder) goes back to the default folder; the path says **(default)** when it's in use.
- **New:** Settings → **This app's folder** (where the app is installed), with **Open**.
- **Changed: where your captures go** (Windows and Linux): your own `C:\Users\<you>\aGolden\aGoldenCapture\Files` (Linux `~/aGolden/aGoldenCapture/Files`), made when the first one is saved, so each account on a shared PC has its own. A folder an earlier version used that still holds files keeps being used: nothing moves by itself.
- **Changed:** **Check for updates** says why GitHub said no (its hourly limit for your network, no release yet, or a refused request) instead of a general error.
- **Changed:** Reset and Uninstall in the Danger zone first put back Windows' Print screen setting if the app changed it.
- **Fixed:** after picking a folder for captures there was no way back to the default one.

No hotkeys and every *After a capture* switch stay off at first. No new internet connections.

## 1.2

- **Fixed:** when opened from another app (for example [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)), the app could take that app's file for its own: its Danger zone showed the wrong file, and Uninstall or a self-update could have acted on it. It now always checks and uses its own file.

## 1.1 — first public release

- **First public release:** screenshots (a region, a set region, the active window on Windows, the full screen), screen recordings (MP4), Record GIF, a picture editor (arrows, text, blur, steps, layers), a video / GIF editor, pins, text from the screen, a colour picker, QR codes and a history. **Everything stays on your computer:** no upload, no share link, no account.
- **Everything starts off:** every "After a screenshot" switch, notifications, hotkeys (none set), tray options, Start with Windows, Ask before quitting, the update check at start and ✨ Claude (works only with your own Claude API key).
- **Tools:** Record GIF and the video / GIF editor use ffmpeg and gifski. On Windows, Settings → Tools → **Get it** says which file, how big and from where, checks its SHA-256 and keeps it in one folder every aGolden app shares. On Linux, gifski comes from Get it and ffmpeg from your package manager (`sudo apt install ffmpeg`). A feature that needs a missing tool doesn't start: a pop-up names it, with **Go to Settings → Tools**.
- **Start setup**, **Settings → Danger zone** (3 presses, then a pop-up), and your files in `Documents\aGoldenCapture`.
- **Windows and Linux** (64-bit). No Android version yet.
