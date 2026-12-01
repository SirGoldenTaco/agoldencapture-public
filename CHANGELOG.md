# What changed in aGoldenCapture

Newest first. Each release on GitHub also lists the files changed since the one before.

## 1.2

- **Fixed:** when opened from another app (for example [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)), the app could take that app's file for its own: its Danger zone showed the wrong file, and Uninstall or a self-update could have acted on it. It now always checks and uses its own file.

## 1.1 — first public release

- **First public release:** screenshots (a region, a set region, the active window on Windows, the full screen), screen recordings (MP4), Record GIF, a picture editor (arrows, text, blur, steps, layers), a video / GIF editor, pins, text from the screen, a colour picker, QR codes and a history. **Everything stays on your computer:** no upload, no share link, no account.
- **Everything starts off:** every "After a screenshot" switch, notifications, hotkeys (none set), tray options, Start with Windows, Ask before quitting, the update check at start and ✨ Claude (works only with your own Claude API key).
- **Tools:** Record GIF and the video / GIF editor use ffmpeg and gifski. On Windows, Settings → Tools → **Get it** says which file, how big and from where, checks its SHA-256 and keeps it in one folder every aGolden app shares. On Linux, gifski comes from Get it and ffmpeg from your package manager (`sudo apt install ffmpeg`). A feature that needs a missing tool doesn't start: a pop-up names it, with **Go to Settings → Tools**.
- **Start setup**, **Settings → Danger zone** (3 presses, then a pop-up), and your files in `Documents\aGoldenCapture`.
- **Windows and Linux** (64-bit). No Android version yet.
