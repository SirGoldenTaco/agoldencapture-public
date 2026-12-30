<!-- source-sha256: 9c4f0a62793081786f3f9a848f2dee94fd544ee220d5734231cb7138d6b802ca -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCapture" width="100%"></p>

# aGoldenCapture

Screenshots, Bildschirmaufnahmen und ein Editor, im Stil von ShareX. Für Windows und Linux. Alles bleibt auf Ihrem
Computer: nichts wird hochgeladen.

- **Aufnehmen:** ein Bereich (Fläche ziehen; unter Windows ein Fenster anklicken, wobei die Auswahl sich daran ausrichtet), ein festgelegter Bereich (dieselbe Fläche jedes Mal), das aktive Fenster (Windows), der Vollbildmodus oder aus der Zwischenablage. Eine Lupe zeigt das exakte Pixel an.
- **Aufnahme** des Bildschirms oder eines Bereichs als MP4-Video (mit dem Computer-Sound, wenn Sie ihn aktivieren), Pausieren und Fortsetzen, oder **GIF aufnehmen**: Die Aufnahme wird auf Ihrem Computer in ein GIF umgewandelt.
- **aGoldenCapture aus Aufnahmen ausschließen** (Einstellungen → Aufnahme, standardmäßig deaktiviert): Wie bei OBS bleibt das Fenster geöffnet, erscheint aber nie in Screenshots oder Aufnahmen, auch nicht in den Aufnahmen oder Bildschirmfreigaben anderer Apps. Diese Version schaltet es beim ersten Öffnen einmalig aus, auch wenn Sie es zuvor aktiviert hatten.
- **Werkzeuge:** Farbe auswählen (kopiert ihren Code), QR-Code lesen, Text vom Bildschirm (die eigene Texterkennung von Windows, nur Windows).
- **Der Editor:** Zuschneiden, Pfeile, Linien, Rahmen, Kreise, Stift, Textmarker, Text, nummerierte Schritte, Unschärfe und Pixeln, mit Ebenen, Rückgängig und Wiederholen. Danach Speichern, Speichern unter, Kopieren oder Anheften (hält es über allem).
- **Der Video-/GIF-Editor:** Eine Aufnahme in Teile schneiden, diese entfernen oder neu anordnen, zuschneiden, Größe, Geschwindigkeit, umkehren, mit oder ohne Sound, dann eine MP4- oder GIF-Kopie speichern (das Original wird nie verändert).
- **Verlauf** listet alles auf, was auf diesem Computer aufgenommen wurde, mit Entwürfen für Bearbeitungen, die Sie gespeichert haben, um sie später fertigzustellen. **Wörter in meinen Screenshots durchsuchen** (Windows, deaktiviert): Die eigene Texterkennung von Windows liest jedes Bild einmalig auf diesem Computer, sodass die Suche im Verlauf sie anhand dessen findet, was sie zeigen.
- **Scroll-Aufnahme (Windows):** Einen Bereich auswählen, Start drücken, und die App dreht das Mausrad darüber automatisch und fügt die Ansichten zu einem hohen Bild zusammen (sie sendet niemals Tasten oder Klicks).
- **Vollbild:** Alle Bildschirme in einem Bild, oder der Monitor, den Sie auswählen (oder der, auf dem sich die Maus befindet).
- **Aufnahmen:** Ihr Mikrofon (gemischt mit dem Computer-Sound) und Ihre Webcam in einer runden Blase, beide deaktiviert; Aufnahmebereich verschieben und in der Größe ändern.
- **Schön machen** (ein Hintergrund, Raum drumherum, abgerundete Ecken, ein Schatten, ein Rahmen) und **Hervorheben** (ein Spotlight, eine Lupe) im Editor.
- **Ganze Seite (Brave und andere Chromium-Browser, deaktiviert):** Eine Browser-Erweiterung zeichnet eine ganze Webseite und übergibt sie an die App. Einstellungen → Browser-Erweiterung (Ganze Seite) → **Browser-Erweiterung Seiten an die App übergeben lassen** startet deaktiviert; wenn aktiviert, schreibt die App die Erweiterung in `C:\Users\<you>\aGolden\aGoldenCapture\extension` und lauscht nur auf diesem Computer (`127.0.0.1`, Ports 47613–47616 oder ein freier Port), wobei sie nur ein Bild von der Erweiterung mit dem von der App vergebenen Schlüssel macht. Sie laden sie selbst (brave://extensions → Entwicklermodus → Nicht gepacktes laden).
- **Sicherung (optional, deaktiviert):** Kopien der Einstellungen dieser App an den Orten, die Sie auswählen: ein Ordner (Ordner von OneDrive, Google Drive und Dropbox funktionieren auch), ein USB-Stick oder WebDAV / Nextcloud (eine Adresse, die Sie eingeben). Ihre Schlüssel werden nur in eine Kopie aufgenommen, wenn Sie sie mit einem Passwort sperren (AES-256-GCM).
- **Einstellungen → Protokolle:** Die App führt eine kurze Liste ihrer eigenen Fehler nur auf diesem Computer (`Settings\logs\errors.txt`, maximal 512 KB); nichts wird gesendet. **Meine Protokolle exportieren** speichert eine Kopie mit Ihrem Benutzernamen, dem Namen dieses Computers, Ihrem Home-Ordner, E-Mail- und Internetadressen sowie Schlüsseln entfernt und zeigt sie an, bevor Sie sie speichern.
- **✨ KI (optional, deaktiviert: Einstellungen → KI/Internet startet bei Aus).** Im Editor: Text in einem Bild kopieren, übersetzen, erklären, benennen oder **Persönliche Informationen ausblenden** (verwischt Namen, E-Mails, Nummern und Gesichter, die es findet). Wer antwortet, ist Ihre Wahl: **Claude** (Ihr eigener Schlüssel, `api.anthropic.com`), **OpenRouter** (Ihr eigener Schlüssel, `openrouter.ai`; kostenlose Modelle werden von Anbietern ausgeführt, die das, was Sie senden, möglicherweise aufbewahren, und die Karte sagt das auch), **Anderer Dienst** (jede OpenAI-kompatible Adresse und jeder Schlüssel, den Sie eingeben) oder **Auf diesem PC** (Ollama unter `127.0.0.1:11434`: nichts verlässt Ihren Computer). Jede Karte sagt, wohin es geht und was gesendet wird.
- **KI bleibt unsichtbar, bis Sie sie wollen.** Einstellungen → **KI-Funktionen anzeigen** startet deaktiviert: Bis Sie es aktivieren, wird nirgendwo in der App etwas über KI angezeigt, jede KI-Einstellung ist deaktiviert und es wird niemals etwas an eine KI gesendet.
- **Nichts ist anfangs aktiviert.** Jeder Schalter in Einstellungen startet deaktiviert und es ist keine Schnellstarttaste festgelegt: Wählen Sie Ihre in Einstellungen → Schnellstarttasten (zum Beispiel `Ctrl+PrintScreen` für einen Bereich).
- **Wohin ein Screenshot geht:** Wenn alle „Nach einem Screenshot“-Schalter deaktiviert sind, erscheint das Fenster der App und der neue Screenshot ist unter **Neueste** und im **Verlauf**, markiert als „nicht gespeichert“, mit einer **Speichern**-Schaltfläche. Ein nicht gespeicherter wird gelöscht, wenn die App geschlossen wird; aktivieren Sie **Im Ordner für Aufnahmen speichern**, um jeden zu behalten (im Ordner für Aufnahmen: C:\Users\<you>\aGolden\aGoldenCapture\Files).

Unter Windows 11 bietet die **Einstellungen** an, die Taste an aGoldenCapture zu übergeben, wenn ein `PrintScreen`-Hotkey das eigene Snipping Tool von Windows öffnet (dabei wird **Einstellungen → Barrierefreiheit → Tastatur → „Druck-Taste zum Öffnen der Bildschirmaufnahme verwenden“** deaktiviert).
**Einstellungen → Hotkeys → Druck-Taste übernehmen** (Windows 11, standardmäßig deaktiviert) erledigt dies dauerhaft: Es deaktiviert dieselbe
Windows-Einstellung (mit `reg.exe`, in den Einstellungen Ihres eigenen Kontos) und die normale Druck-Taste führt aus, was Sie auswählen
(standardmäßig ein Bereich). Der vorherige Zustand der Einstellung wird gespeichert und wiederhergestellt, wenn Sie den Schalter deaktivieren, sowie bei
Zurücksetzen und Deinstallation. Jedes Mal, wenn die Einstellung geändert wird, wird Windows mitgeteilt, dass sich die Tastatureinstellungen geändert haben (die gleiche Meldung, die die
eigene Einstellungsseite von Windows sendet, vom Hilfsprogramm der App), sodass die Druck-Taste sofort reagiert; falls das Tool von Windows
trotzdem geöffnet wird (oder nicht wiederhergestellt wird), melden Sie sich einmal von Windows ab und wieder an. Wenn aGoldenCapture nicht läuft, führt die Druck-Taste
keine Aktion aus. **Windows-Einstellung öffnen** darunter öffnet diese Seite der Windows-Einstellungen, damit Sie sie selbst umschalten oder überprüfen können.
**Einstellungen → Hotkeys → Aufnahmetasten zurücksetzen** ist für den Fall gedacht, dass eine Aufnahmetaste nicht mehr reagiert: Es stoppt eine
festgefahrenen Aufnahme (niemals eine laufende Aufnahme) und übernimmt die Tasten erneut, ohne die App zu schließen. Die App führt
dies auch selbst aus: Wenn eine Aufnahmetaste gedrückt wird und eine Aufnahme seit 20 Sekunden festgefahren ist (kein Auswahlmenü auf dem Bildschirm, keine
laufende Aufnahme), wird die festgefahrene verworfen und die neue Aufnahme gestartet; eine Taste, die nicht übernommen werden konnte, wird
alle 15 Sekunden erneut angefordert. Ein offenes Auswahlmenü oder eine laufende Aufnahme wird dadurch niemals unterbrochen. Durch beide Funktionen wird nichts gespeichert oder gesendet.
Unter Linux erlauben einige Desktops (die meisten Wayland-basierten) Apps nicht, Hotkeys zu verwenden oder den Bildschirm aufzunehmen, ohne nachzufragen: Verwenden Sie die
Schaltflächen in der App oder das Symbol in der Systemleiste.

## Sprachen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Alle außer English wurden mit einem lokalen KI-Modell übersetzt und anschließend
geprüft: Einige Zeilen können auf English bleiben oder etwas steif klingen. Korrekturen sind willkommen (Issue öffnen).

Die App öffnet sich in der Sprache Ihres Geräts, sofern diese vorhanden ist, andernfalls auf Englisch. **Einstellungen → Sprache** ändert dies jederzeit: ein einklappbares Menü mit einer Suchbox, in der jede Sprache in ihrem eigenen Namen geschrieben steht. Jeder Text befindet sich in der App selbst (`web/lang/`): nichts wird online übersetzt und nichts wird heruntergeladen.

## Besonderer Dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Aufnehmen"></a><br><b>Aufnehmen</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Einstellungen (Alles deaktiviert, keine Tastenkürzel, erfundene Pfade)"></a><br><b>Einstellungen (Alles deaktiviert, keine Tastenkürzel, erfundene Pfade)</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Oberfläche der App, erstellt aus diesem Code, aufgenommen im Vorschau-Modus. Die angezeigten Pfade und Dateien sind frei erfunden (`C:\Users\You\…`).</sub>

## Erster Start

Beim ersten Öffnen (und einmal nach einem Update) führt ein kurzes **Start setup** durch jede Einstellung, jeweils einen Bildschirm nach dem anderen. Es ändert sich nichts, es sei denn, Sie ändern es; **Start setup überspringen** lässt alles so, wie es ist, und Einstellungen → Start setup → **Start setup erneut ausführen** zeigt es erneut an. **Vor Beenden fragen** (Einstellungen, aus) sorgt dafür, dass das X und Beenden zuerst fragen.

## Die Werkzeuge

Screenshots brauchen nichts weiter. **GIF aufnehmen** und der **Video-/GIF-Editor** verwenden zwei kostenlose Werkzeuge, die in
**Einstellungen → Werkzeuge** aufgeführt sind, mit Angabe, ob sie gefunden wurden und wofür sie dienen:

- **ffmpeg** (für diese beiden erforderlich). Auf Windows lädt **Holen** BtbNs ffmpeg-Build herunter
  ([BtbNs FFmpeg-Builds](https://github.com/BtbN/FFmpeg-Builds)). Auf Linux installierst du es mit `sudo apt install ffmpeg`.
- **gifski** (optional, die bestaussehenden GIFs; ohne es erstellt ffmpeg sie). **Holen** (Windows und Linux) lädt
  es von [gifskis GitHub-Releases](https://github.com/ImageOptim/gifski) herunter.

Holen funktioniert nur, wenn du darauf drückst, und nur nach Angabe, welche Datei, wie groß und von wo. Die Datei wird
zuerst mit dem von GitHub dafür angegebenen SHA-256-Prüfwert abgeglichen und dann in den gemeinsamen aGolden-Werkzeugordner gelegt (es wird nichts im System installiert).
Die Downloads werden in einen .downloads-Ordner innerhalb des gemeinsamen aGolden-Werkzeugordners gelegt, der nach jedem Download geleert wird. Jedes Werkzeug hat auch eine **Ihre Website**-Schaltfläche.

Werkzeuge, die du mit **Holen** erhältst, werden in einem Ordner gespeichert, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden-Apps verwenden denselben Ordner, sodass ein in einer von ihnen erhaltenes Werkzeug von den anderen gefunden wird: hole es einmal. Dort wird zuerst gesucht, dann in der von dir gewählten Datei, den üblichen Installationsordnern und im PATH.

Hast du ein Werkzeug bereits woanders? Die App findet es auch in seinen üblichen Installationsordnern (neueste Version zuerst), in den Ordnern von winget, Chocolatey und Scoop sowie in deinem PATH. Oder drücke **Datei auswählen…**, um auf deine Kopie zu zeigen (nur auf diesem Gerät gespeichert; **Meine Auswahl vergessen** macht es rückgängig). Es wird nie in den eigenen Ordnern anderer Apps gesucht. Wenn ein Werkzeug fehlt, geben GIF aufnehmen und der Editor an, welches, anstatt zu fehlschlagen.

## Nicht als Administrator ausführen

aGoldenCapture benötigt keine Administratorrechte, und [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bietet nicht mehr an, es als Administrator zu öffnen. Wenn Sie es auf diese Weise selbst öffnen (Rechtsklick → Als Administrator ausführen), **funktioniert die Aufnahme von Videos oder GIFs nicht**: Windows verweigert es, den Bildschirm an den Recorder eines Programms zu übergeben, das als Administrator ausgeführt wird (eine Einschränkung der Engine, auf der die App basiert; Screenshots sind nicht betroffen). Die App weist darauf hin, wenn dies geschieht: Schließen Sie sie, öffnen Sie sie auf die normale Weise und nehmen Sie erneut auf. Wenn Aufnahmen nach Programm sortiert werden, wird ein Programm, das selbst als Administrator ausgeführt wird, nach seinem Dateinamen benannt.

## Installation

Lade die neueste Datei von [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases) herunter:

- **Windows:** `aGoldenCapture.exe` (nichts zu installieren).
- **Linux:** `aGoldenCapture.AppImage`: Erlaube die Ausführung als Programm (`chmod +x`) und starte es anschließend.

Die App prüft nur dann auf Updates, wenn du es anforderst (Einstellungen → Auf Updates prüfen), oder jedes Mal beim Öffnen, wenn du diese Option aktivierst. Eine gefundene neue Version wird nur installiert, wenn du auf **Aktualisieren** klickst, es sei denn, du aktivierst **Sofort installieren, wenn ich auf „Auf Updates prüfen“ klicke** (Einstellungen → Updates, standardmäßig deaktiviert).

Die .exe-Datei und das AppImage können aus jedem beliebigen Ordner ausgeführt werden, in den du sie legst, und können jederzeit verschoben werden: Die von der App gespeicherten Daten befinden sich in ihrem eigenen Ordner (siehe [Wo die App Daten speichert](#where-it-keeps-things)), niemals daneben.

## Was es über das Internet sendet

Von sich aus: nichts. Beim Öffnen wird nichts aus dem Internet geladen (der Rechtschreibprüfer ist aus). Ihre Screenshots und
Aufnahmen verlassen Ihren Computer nie. **Text aus dem Bildschirm** nutzt die eigene Texterkennung von Windows und **QR-Code lesen**
nutzt einen QR-Reader innerhalb der App: Beide arbeiten nur auf Ihrem Computer und gehen nie online (ein QR-Code, der einen Link enthält,
öffnet diesen nur, wenn Sie auf seine Benachrichtigung klicken).

- **✨ KI** (nur, wenn Sie eine auswählen, ihren Schlüssel hinzufügen und sie im Editor verwenden): Das Bild im Editor (verkleinert) und Ihre Anfrage werden an die von Ihnen gewählte KI gesendet: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), die Adresse, die Sie eingegeben haben (Anderer Dienst), oder nirgendwo außer diesem Computer (Auf diesem PC, `127.0.0.1:11434`). **Test** und **Aktualisieren** fordern von diesem Dienst seine Liste der Modelle an.
- **Sicherung auf WebDAV / Nextcloud (nur, wenn Sie diesen Ort hinzufügen):** Die Kopie der Einstellungen wird an die Adresse gesendet, die Sie eingegeben haben, mit dem Benutzernamen und App-Passwort, die Sie angegeben haben.
- **Ganze Seite:** nicht das Internet: Wenn der Schalter aktiviert ist, lauscht die App auf `127.0.0.1` auf die Erweiterung in Ihrem eigenen Browser, nur auf diesem Computer.
- **Holen** (nur, wenn Sie darauf drücken und ja sagen): Fragt die GitHub-Release-Seite dieses Tools (api.github.com) nach der neuesten
  Version und lädt dann diese eine Datei herunter.
- **Nach Updates suchen:** Fragt die Releases-Seite dieses Repositories nach der neuesten Version.
- **Ihre Website:** Öffnet die Website des Tools in Ihrem Browser, nur wenn Sie darauf klicken.
- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eines der anderen öffentlichen aGolden-Apps, mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **aGoldenHub-Leiste am unteren Rand der App anzeigen** (anfangs aus) fügt eine Leiste hinzu, die durch sie hindurchgeht. Beide sind
  normale Links: Es wird nichts geladen oder gesendet, bis Sie auf einen klicken.

## Wo die App Daten speichert

- **Windows:** Alles, was die App speichert, befindet sich in einem Ordner deines eigenen Windows-Kontos, `C:\Users\<you>\aGolden\aGoldenCapture`:
  `Settings` (ihre Einstellungen, die Verlaufsliste, Entwürfe unvollendeter Bearbeitungen, deine AI-Keys, falls du welche hinzufügst, ihre Fehlerliste in `logs`, Sicherungskopien, die auf diesem Computer aufbewahrt werden), `extension` (nur, wenn der Full-Seiten-Schalter aktiviert ist), `Files` (deine Captures, es sei denn, du wählst in Einstellungen → Dateien einen anderen Ordner) und, falls die App ein Hilfsprogramm benötigt, `bin` (wird vor jedem Start anhand seines
  SHA-256-Werts geprüft; es wird nichts aus einem temporären Ordner ausgeführt). Nur dein Konto kann ihn öffnen, daher hat jedes Konto
  auf einem gemeinsam genutzten PC seinen eigenen.
- **Linux:** dasselbe, in `~/aGolden/aGoldenCapture`.
- **Die .exe (oder AppImage) kann in jedem beliebigen Ordner liegen** und kann jederzeit verschoben werden: nichts hängt davon ab, wo sie sich befindet. Sie wird nie
  von selbst verschoben.
- **Kommen von einer früheren Version:** ihre Einstellungen werden einmalig von `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`) hierher
  verschoben; der alte Ordner wird erst entfernt, nachdem die Kopie geprüft wurde. Ein Dateien-Ordner, den eine frühere Version verwendet hat und der noch
  Dateien enthält, wird weiterhin verwendet (nichts wird von selbst verschoben). **Einstellungen → Dateien** zeigt dann diesen Ordner als *(ältere Standard, noch
  in Verwendung)* mit einer **In den aGolden-Ordner verschieben**-Schaltfläche an: Sie fragt, ob die Captures, die die App dort gespeichert hat,
  verschoben werden sollen (**Verschieben** / **Wo sie sind lassen**; alles andere in diesem Ordner bleibt), und neue Captures gehen dann nach `Files`.
- **Keys (deine AI-Keys) werden verschlüsselt gespeichert:** auf Windows mit dem eigenen Schutz deines Kontos (DPAPI), auf Linux im
  System-Keyring (ohne Keyring: nur, während die App läuft, sodass du sie beim nächsten Mal erneut eingibst).
  Eine, die eine frühere Version im Klartext gespeichert hat, wird beim ersten Lesen verschlüsselt.

**Einstellungen → Dateien → Ändern…** wählt einen anderen Ordner; **Standard verwenden** kehrt zurück. Wenn du es änderst, fragt die App, ob das bereits Gespeicherte verschoben werden soll: nur die Captures, die sie dort gespeichert hat (die in ihrem Verlauf), werden verschoben; alles andere in diesem Ordner bleibt, und wenn es nichts Eigenes gibt, wird nichts gefragt. Einstellungen → **Ordner dieser App** → **Öffnen** zeigt, wo sich die App selbst befindet.

## Was es auf Ihrem Computer schreibt

Während die App läuft, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien in ihrem eigenen `Einstellungen`-Ordner: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) zurückgelassen wird, bevor die App aktualisiert, deinstalliert oder geschlossen wird, oder von einer zweiten Kopie dieser App, wenn Sie deren **Force close** wählen (die offene Kopie wird dann auf die normale Weise beendet), und `raise.txt`, die von aGoldenHub zurückgelassen wird, wenn Sie die App dort anklicken, während sie bereits geöffnet ist (sie kommt dann in den Vordergrund). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine übrig gebliebene Notiz beim Start. Nichts wird online gesendet.

Ihre Aufnahmen in C:\Users\<you>\aGolden\aGoldenCapture\Dateien (Linux: ~/aGolden/aGoldenCapture/Dateien; oder der Ordner, den Sie auswählen; Screenshots nur, wenn **Keep it in the captures
folder** aktiviert ist); in ihrem `Einstellungen`-Ordner: ihre Einstellungen, die Historienliste, Entwürfe unvollendeter Bearbeitungen, Ihre KI-Schlüssel (nur, wenn Sie welche hinzufügen), ihre Fehlerliste (`logs\errors.txt`) und der Speicherort der Werkzeuge, die Sie mit Datei auswählen… gewählt haben; während ein GIF oder eine Bearbeitung erstellt wird, ein eigener temporärer Ordner, der nach Abschluss gelöscht wird; Werkzeug-Downloads in einem .downloads-Ordner innerhalb des gemeinsamen aGolden-Werkzeugordners (nach jedem Download geleert).

**Änderungen an Windows (Windows 11, nur mit Einstellungen → Hotkeys → Druck-Taste übernehmen aktiviert):** ein Wert in den Einstellungen Ihres eigenen Kontos, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, auf 0 gesetzt mit Windows' eigenem `reg.exe`. Der vorherige Wert wird gespeichert und wiederhergestellt, wenn Sie den Schalter ausschalten, sowie durch Zurücksetzen und Deinstallation. Wenn Sie die App manuell löschen, während der Schalter aktiviert ist, schalten Sie ihn zuerst aus oder setzen Sie den Wert selbst zurück (Windows-Einstellungen → Barrierefreiheit → Tastatur → *Druck-Taste zum Öffnen der Bildschirmaufnahme verwenden*).

**Programme, die es startet (neu):** `reg.exe` (nur für diesen Schalter: liest, setzt oder entfernt diesen einen Wert). Ihr eigener Helfer informiert Windows auch darüber, dass sich diese Einstellung geändert hat, sodass die Druck-Taste sofort reagiert.

## Pop-ups and command windows

Jede Frage und jede Meldung ist ein eigenes Pop-up der App mit eigenem Erscheinungsbild. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up in der App sagt dies zuerst mit einer Beschreibung, was es tut: während ein Update installiert wird (**Update to v…**, **Force update** oder **Install right away when I press Check for updates**: Die eigene Eingabeaufforderung von Windows wartet darauf, dass die App geschlossen wird, legt die neue Version anstelle der alten .exe ab, öffnet die App erneut und schließt sich selbst) und für **Reset the app** / **Uninstall** im Danger zone (es beendet die Aufgabe, sobald die App geschlossen wurde).

**Force close** (wird angeboten, wenn eine zweite Kopie geöffnet wird, während bereits eine geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Schließen verweigert, sagt ein Pop-up dies und fragt zuerst. Erst nach **Yes** startet die App Windows PowerShell einmalig, ohne Fenster, um Windows um Administratorrechte zu bitten (Windows zeigt seine eigene Frage) und diese Kopie zu schließen; es wird nichts anderes ausgeführt. **No** lässt alles so, wie es ist.

Die Frage **Quit …?** (wird angezeigt, wenn **Ask before quitting** aktiviert ist) hat ein **Don't ask again**-Kästchen: Wenn man es anhakt und **Quit** drückt, wird **Ask before quitting** deaktiviert, und Einstellungen aktiviert es wieder. Kein anderes Pop-up hat ein solches Kästchen; die Danger zone und alles, was Dateien verschiebt oder löscht, fragt jedes Mal.

## Selbst prüfen

- **Der Code:** Alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/`).
- **Von GitHub erstellt:** Jede Version wird von GitHub Actions aus diesem Code ([`.github/workflows/build.yml`](.github/workflows/build.yml)) auf den eigenen Maschinen von GitHub (Windows und Linux) erstellt; nichts wird manuell hochgeladen. Jede Version benennt den Commit und verlinkt auf den exakten Build.
- **Signierte Attestationen:** GitHub signiert einen Nachweis darüber, welcher Build jede Datei erstellt hat. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 und VirusTotal:** Jede Version listet die SHA-256-Prüfsumme jeder Datei auf und verlinkt deren VirusTotal-Scan (ca. 70 Antiviren-Engines).
- **Kein Log-Server:** Die App verfügt über keine Adresse, an die Logs oder Berichte gesendet werden.

## Entfernen

> ⚠️ **App zurücksetzen** und **Deinstallieren** sind nicht rückgängig zu machen: Sie löschen Ihren Aufnahmeverlauf, Entwürfe unvollendeter Bearbeitungen sowie die Einstellungen, einschließlich Ihres Claude-API-Schlüssels. **Von Ihnen gespeicherte Dateien bleiben erhalten**, es sei denn, Sie aktivieren das Kästchen unten.

**Aus der App:** Einstellungen → **Gefahrenzone** (dunkelrot, eingeklappt, bis Sie sie öffnen). Drücken Sie eine Schaltfläche 3-mal, dann fragt die App noch einmal nach und zeigt genau an, was gelöscht und was behalten wird; es passiert nichts, es sei denn, Sie sagen Ja.

- **App zurücksetzen** leert den `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt `Settings` und `bin`, die Verknüpfungen sowie das Starten mit Windows (Linux: bei der Anmeldung) und teilt Ihnen mit, wo sich die .exe befindet (sie wird nur gelöscht, wenn sie sich im App-Ordner befindet; andernfalls löschen Sie sie selbst). **Von Ihnen gespeicherte Aufnahmen bleiben erhalten**, es sei denn, Sie aktivieren **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (anfänglich nicht aktiviert). Ein Ordner, den Sie selbst ausgewählt haben, bleibt immer erhalten. Der App-Ordner wird nur entfernt, wenn nichts mehr darin enthalten ist.
- Beide Funktionen stellen zunächst die Windows-Einstellung *Druck-Taste übernehmen zum Öffnen der Bildschirmaufnahme* wieder her, falls die App sie geändert hat.

**Manuell:**

**Windows:** Schließen Sie die App (auch aus dem Systembereich) und löschen Sie `aGoldenCapture.exe`, wo auch immer Sie sie abgelegt haben, dann `C:\Users\<you>\aGolden\aGoldenCapture` (der `Files`-Ordner enthält Ihre gespeicherten Daten: behalten Sie ihn, wenn Sie ihn benötigen). Wenn Sie *Mit Windows starten* aktiviert haben, deaktivieren Sie es zuerst. Wenn Sie *Druck-Taste übernehmen* aktiviert haben, deaktivieren Sie es ebenfalls zuerst. Werkzeuge, die Sie mit *Holen* erhalten haben, befinden sich in `%LOCALAPPDATA%\aGolden tools` (andere aGolden-Apps nutzen sie ebenfalls: löschen Sie es nur, wenn keine App sie benötigt).

**Linux:** Schließen Sie die App (auch aus dem Systembereich) und löschen Sie `aGoldenCapture.AppImage`, dann `~/aGolden/aGoldenCapture`. Wenn Sie *Beim Anmelden starten* aktiviert haben, deaktivieren Sie es zuerst (oder löschen Sie die Datei in `~/.config/autostart`). Ein Schlüssel, der in Ihrem System-Schlüsselbund gespeichert ist, bleibt dort, bis Sie ihn mit der Schlüsselbund-App Ihres Desktops entfernen. Werkzeuge befinden sich in `~/.local/share/aGolden tools`.

## Lizenzen

ffmpeg und gifski sind nicht Teil der App: Du erhältst sie selbst, direkt von den jeweiligen Entwicklern, unter deren eigenen Lizenzen
(ffmpeg: GPL in BtbNs Builds; gifski: AGPL-3.0). Die Lizenzdatei eines Tools wird im App-Ordner neben dem Tool abgelegt, sofern
der Download eine solche enthält.

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md). In der App: **Einstellungen → Idee vorschlagen oder Fehler melden** (öffnet diese Seite; die App selbst sendet nichts).

## Lizenz

MIT, siehe [LICENSE](LICENSE) (ffmpeg und gifski haben eigene, oben). Ein Hobbyprojekt, bereitgestellt wie es ist, ohne Gewährleistung.
