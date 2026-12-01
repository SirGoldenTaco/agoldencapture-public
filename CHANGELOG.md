# What changed in aGoldenCapture

Newest first. Each release on GitHub also lists the files changed since the one before.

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
