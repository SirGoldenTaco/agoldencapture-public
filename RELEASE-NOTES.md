## What changed

- **⚠ Fixed: changing the files folder could move files that weren't the app's.** In 1.2, after you had picked a folder of your own in Settings → Files, changing the folder again offered to move **every** file in that folder, not only this app's. If you pressed **Move them**, those files were moved (never deleted) into the folder you switched to: look there to put them back. Now only the captures the app saved there (the ones in its History) move; anything else in a folder you picked stays, and if there's nothing of its own, nothing is asked.
- **New: Settings → Hotkeys → Take over the Print screen key** (Windows 11, **off**): turns off Windows' *Use the Print screen key to open screen capture* (one value in your own account, set with Windows' `reg.exe`; what it was is kept and put back when you turn the switch off, and by Reset and Uninstall), and the plain Print screen key does what you pick (a region by default). Windows is told right away. **Open the Windows setting** opens that page of Windows' Settings.
- **New:** Settings → Files → **Use the default** (shown when you picked a folder) goes back to the default folder; the path says **(default)** when it's in use.
- **New:** Settings → **This app's folder** (where the app is installed), with **Open**.
- **Changed: where your captures go** (Windows and Linux): your own `C:\Users\<you>\aGolden\aGoldenCapture\Files` (Linux `~/aGolden/aGoldenCapture/Files`), made when the first one is saved, so each account on a shared PC has its own. A folder an earlier version used that still holds files keeps being used: nothing moves by itself.
- **Changed:** **Check for updates** says why GitHub said no (its hourly limit for your network, no release yet, or a refused request) instead of a general error.
- **Changed:** Reset and Uninstall in the Danger zone first put back Windows' Print screen setting if the app changed it.
- **Fixed:** after picking a folder for captures there was no way back to the default one.

No hotkeys and every *After a capture* switch stay off at first. No new internet connections.
