<!-- source-sha256: 4652ab602d19bf42b8f23ee36101dcc3a56f16f9e0b5f3689e1a5c722e642231 -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

# aGoldenCapture

Screenshots, Bildschirmaufnahmen und ein Editor im Stil von ShareX. Für Windows und Linux. Alles bleibt auf Ihrem
Computer: nichts wird hochgeladen.

- **Aufnehmen:** Einen Bereich (ziehen Sie eine Fläche; unter Windows klickt man auf ein Fenster und die Auswahl rast darauf ein), einen festen Bereich (immer die gleiche Fläche), das aktive Fenster (Windows), den Vollbildschirm oder aus der Zwischenablage. Eine Lupe zeigt das genaue Pixel.
- **Aufzeichnen** Sie den Bildschirm oder einen Bereich als MP4-Video (mit dem Computer-Sound, wenn Sie ihn aktivieren), pausieren und fortsetzen Sie es, oder **GIF aufnehmen**: Die Aufnahme wird auf Ihrem Computer in ein GIF umgewandelt.
- **Halten Sie aGoldenCapture von Aufnahmen fern** (Einstellungen → Aufzeichnung, standardmäßig deaktiviert): Wie OBS bleibt das Fenster geöffnet, wird aber nie in Screenshots oder Aufnahmen angezeigt, auch nicht in Aufnahmen oder Bildschirmfreigaben anderer Apps. Diese Version schaltet es einmal beim ersten Öffnen aus, auch wenn es zuvor aktiviert war.
- **Werkzeuge:** Wählen Sie eine Farbe aus (kopiert ihren Code), lesen Sie einen QR-Code, Text vom Bildschirm (Windows' eigene Texterkennung, nur Windows).
- **Der Editor:** Zuschneiden, Pfeile, Linien, Kästen, Kreise, Stift, Textmarker, Text, nummerierte Schritte, Weichzeichnen und Pixeln, mit Ebenen, Rückgängig und Wiederherstellen. Dann Speichern, Als speichern, Kopieren oder Anpinnen (hält es über allem).
- **Der Video-/GIF-Editor:** Schneiden Sie eine Aufnahme in Teile, entfernen oder ordnen Sie sie neu an, beschneiden, Größe, Geschwindigkeit, umkehren, mit oder ohne Ton, und speichern Sie dann eine MP4- oder GIF-Kopie (das Original wird nie geändert).
- **Verlauf** listet alles auf, was auf diesem Computer aufgenommen wurde, mit Entwürfen für Bearbeitungen, die Sie später fertigstellen möchten.
- **✨ Claude** (optional, deaktiviert: Einstellungen → Claude, mit Ihrem eigenen Claude API-Schlüssel): Kopieren Sie im Editor den Text in einem Bild, übersetzen Sie ihn, erklären Sie ihn, benennen Sie ihn oder **Persönliche Informationen ausblenden** (verschwimmt Namen, E-Mails, Nummern und Gesichter, die es findet). Sie zahlen Anthropic dafür, pro Anfrage.
- **KI bleibt außer Sicht, bis Sie sie wünschen.** Einstellungen → **KI-Funktionen anzeigen** ist standardmäßig deaktiviert: Bis Sie es aktivieren, wird nirgendwo in der App etwas über KI angezeigt, jede KI-Einstellung ist deaktiviert und nichts wird jemals an eine KI gesendet.
- **Nichts ist standardmäßig aktiviert.** Jeder Schalter in den Einstellungen ist standardmäßig deaktiviert und es ist keine Tastenkombination festgelegt: Wählen Sie Ihre in Einstellungen → Hotkeys (z. B. `Ctrl+PrintScreen` für einen Bereich).
- **Wohin ein Screenshot geht:** Mit jedem "Nach einem Screenshot"-Schalter deaktiviert, öffnet sich das App-Fenster und der neue Screenshot befindet sich unter **Neueste** und in **Verlauf**, markiert als "nicht gespeichert", mit einem **Speichern**-Button. Ein nicht gespeicherter Screenshot wird gelöscht, wenn die App geschlossen wird; aktivieren Sie **Im Ordner "Aufnahmen" speichern**, um jeden Screenshot zu behalten (im Ordner: C:\Users\<you>\aGolden\aGoldenCapture\Files).

On Windows 11, wenn die `PrintScreen`-Taste das Snipping Tool von Windows öffnet, bietet Einstellungen die Möglichkeit, die Taste an
aGoldenCapture zu übergeben (deaktiviert Einstellungen → Barrierefreiheit → Tastatur → "Taste „Druck“ zum Öffnen der Bildschirmaufnahme verwenden").
**Einstellungen → Hotkeys → Übernahme der Druck-Taste** (Windows 11, standardmäßig deaktiviert) erledigt dies dauerhaft: Es deaktiviert dieselbe
Windows-Einstellung (mit `reg.exe` in den Einstellungen Ihres Kontos) und die einfache Druck-Taste macht das, was Sie auswählen
(standardmäßig eine Region). Der vorherige Zustand der Einstellung wird gespeichert und wiederhergestellt, wenn Sie den Schalter deaktivieren, sowie durch Zurücksetzen und
Deinstallation. Jedes Mal, wenn diese Einstellung geändert wird, wird Windows mitgeteilt, dass sich die Tastatureinstellungen geändert haben (dieselbe Meldung, die die
eigene Einstellungsseite von Windows sendet, vom Hilfsprogramm der App), sodass die Druck-Taste sofort reagiert. Wenn das Tool von Windows weiterhin
geöffnet wird (oder nicht wiederhergestellt wird), melden Sie sich einmal von Windows ab und wieder an. Während aGoldenCapture nicht ausgeführt wird, passiert bei Druck auf die Druck-Taste nichts. **Öffnen Sie die Windows-Einstellung** darunter, um diese Seite der Windows-Einstellungen zu öffnen und sie selbst zu ändern oder zu überprüfen.
**Einstellungen → Hotkeys → Erneutes Zuweisen der Aufnahmetasten** ist für den Fall, dass eine Aufnahmetaste nicht mehr funktioniert: Sie stoppt eine hängende Aufnahme (niemals eine laufende Aufnahme) und übernimmt die Tasten erneut, ohne die App zu schließen. Die App macht dies auch selbst: Wenn eine Aufnahmetaste gedrückt wird und eine Aufnahme seit 20 Sekunden hängen (kein Picker auf dem Bildschirm, keine Aufnahme), wird die hängende Aufnahme abgebrochen und die neue Aufnahme gestartet; eine Taste, die nicht übernommen werden konnte, wird alle 15 Sekunden erneut abgefragt. Ein geöffneter Picker oder eine laufende Aufnahme werden dadurch niemals unterbrochen. Es werden weder Daten gespeichert noch versendet.
Unter Linux lassen einige Desktops (die meisten Wayland-basierten) keine Hotkeys zu oder ermöglichen keine Bildschirmaufnahmen ohne Nachfrage: Verwenden Sie die
Buttons in der App oder das Tray-Symbol.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: Englisch, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 und 繁體中文. Alle außer Englisch wurden mit einem lokalen KI-Modell übersetzt und dann überprüft: Einige Zeilen können in Englisch bleiben oder etwas steif klingen. Korrekturen sind willkommen (öffnen Sie ein Issue).

Die App öffnet in der Sprache Ihres Geräts, falls verfügbar, andernfalls auf Englisch. **Einstellungen → Sprache** ändert dies jederzeit: Ein zusammenklappbares Menü mit einem Suchfeld, in dem jede Sprache in ihrem eigenen Namen geschrieben steht. Jeder Text befindet sich in der App selbst (`web/lang/`): Nichts wird online übersetzt und nichts heruntergeladen.

## Besonderer Dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Capture"></a><br><b>Capture</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Settings (everything off, no hotkeys, made-up paths)"></a><br><b>Settings (everything off, no hotkeys, made-up paths)</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Oberfläche der App, die mit diesem Code in einem Vorschau-Modus erstellt wurde. Angezeigte Pfade und Dateien sind fiktiv (`C:\Users\You\…`).</sub>

## Erster Start

Beim ersten Öffnen (und einmal nach einem Update) führt eine kurze **Ersteinrichtung** Sie durch jede Einstellung, jeweils auf einem eigenen Bildschirm. Nichts ändert sich, es sei denn, Sie ändern es; **Ersteinrichtung überspringen** lässt alles wie es ist, und Einstellungen → Ersteinrichtung → **Ersteinrichtung erneut ausführen** zeigt sie erneut an. **Vor dem Beenden fragen** (Einstellungen, deaktiviert) bewirkt, dass das X und Beenden zuerst nachfragen.

## Die Werkzeuge

Screenshots benötigen nichts weiter. **GIF aufnehmen** und der **Video-/GIF-Editor** verwenden zwei kostenlose Tools, die in
**Einstellungen → Werkzeuge** mit Angabe aufgeführt sind, ob sie gefunden wurden und wofür sie dienen:

- **ffmpeg** (für beide benötigt). Unter Windows lädt **Herunterladen** die ffmpeg-Version von BtbN herunter
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)). Unter Linux installieren Sie es mit `sudo apt install ffmpeg`.
- **gifski** (optional, erzeugt die am besten aussehenden GIFs; ohne ihn erstellt ffmpeg sie). **Herunterladen** (Windows und Linux) lädt es von
  [gifski's GitHub releases](https://github.com/ImageOptim/gifski) herunter.

Herunterladen funktioniert nur, wenn Sie darauf klicken, und erst nachdem Sie die Dateigröße und den Speicherort angegeben haben. Die Datei wird zunächst anhand des SHA-256-Werts überprüft, den GitHub dafür angibt, und dann in den gemeinsamen aGolden-Tools-Ordner gelegt (nichts wird im System installiert).
Die Downloads werden in einen Ordner .downloads innerhalb des gemeinsamen aGolden-Tools-Ordners verschoben und nach jedem Download geleert. Jedes Tool hat auch eine Schaltfläche **Zur Website**.

Tools, die du mit **Herunterladen** erhältst, werden in einem Ordner gespeichert: `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden-Apps verwenden denselben Ordner, sodass ein Tool, das du in einer davon erhalten hast, auch von den anderen gefunden wird: einmal herunterladen, für alle. Es wird zuerst dort gesucht, dann in der von dir gewählten Datei, den üblichen Installationsordnern und in PATH.

Hast du ein Tool bereits an einem anderen Ort? Die App findet es auch in den üblichen Installationsordnern (neueste Version zuerst), in den Ordnern von winget, Chocolatey und Scoop sowie in deinem PATH. Oder drücke **Datei auswählen…**, um auf deine Kopie zu verweisen (wird nur auf diesem Gerät gespeichert; **Meine Auswahl vergessen** hebt dies auf). Sie sucht niemals in den eigenen Ordnern anderer Apps. Wenn ein Tool fehlt, zeigen Record GIF und der Editor an, welches, anstatt zu fehlschlagen.

## Nicht als Administrator ausführen

aGoldenCapture benötigt keine Administratorrechte, und [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bietet nicht mehr an, es als Administrator zu öffnen. Wenn du es selbst auf diese Weise öffnest (Rechtsklick → Als Administrator ausführen), **funktiert die Aufzeichnung eines Videos oder GIFs nicht**: Windows verweigert
dem Recorder die Übergabe des Bildschirms von einem Programm, das als Administrator ausgeführt wird (eine Einschränkung der Engine, auf der die App basiert; Screenshots sind davon nicht betroffen). Die App teilt dies mit, wenn es passiert: schließe sie, öffne sie auf die normale Weise und nimm erneut auf.
Wenn Aufnahmen nach Programm sortiert werden, wird ein Programm, das selbst als Administrator ausgeführt wird, anhand seines Dateinamens benannt.

## Installation

Lade die neueste Datei von [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases) herunter:

- **Windows:** `aGoldenCapture.exe` (nichts zu installieren).
- **Linux:** `aGoldenCapture.AppImage`: erlaube es, als Programm auszuführen (`chmod +x`), und starte es dann.

Die App prüft nur auf Updates, wenn du darum bittest (Einstellungen → Nach Updates suchen), oder jedes Mal, wenn sie geöffnet wird, wenn du dies aktivierst. Eine neue Version, die sie findet, wird nur installiert, wenn du Aktualisieren drückst, es sei denn, du aktivierst **Sofort installieren, wenn ich Nach Updates suchen drücke** (Einstellungen → Updates, standardmäßig deaktiviert).

Die .exe und die AppImage können von jedem Ordner aus ausgeführt werden, in den du sie legst, und du kannst sie jederzeit verschieben: Die App speichert ihre Daten in
ihrem eigenen Ordner (siehe [Wo es Dinge speichert](#where-it-keeps-things)), niemals daneben.

## Was es über das Internet sendet

An sich: nichts. Es wird nichts aus dem Internet geladen, wenn es geöffnet wird (die Rechtschreibprüfung ist deaktiviert). Ihre Screenshots und
Aufnahmen verlassen niemals Ihren Computer. **Text vom Bildschirm** verwendet die eigene Texterkennung von Windows und **QR-Code lesen**
verwendet einen QR-Code-Leser innerhalb der App: beides funktioniert nur auf Ihrem Computer und geht niemals online (ein QR-Code mit einem Link öffnet diesen nur, wenn Sie seine Benachrichtigung anklicken).

- **✨ Claude** (nur wenn Sie es aktivieren, Ihren Schlüssel hinzufügen und im Editor verwenden): das Bild im Editor (verkleinert) und Ihre Anfrage gehen mit Ihrem Schlüssel an die API von Anthropic.
- **Herunterladen** (nur wenn Sie darauf drücken und Ja sagen): fragt die GitHub-Release-Seite dieses Tools (api.github.com) nach der neuesten
  Version und lädt dann diese eine Datei herunter.
- **Auf Updates prüfen:** fragt die Releases-Seite dieses Repositorys nach der neuesten Version.
- **Die Website:** öffnet die Website des Tools in Ihrem Browser, nur wenn Sie darauf klicken.
- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): die Karte zeigt eine der anderen öffentlichen aGolden-Apps mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Die aGoldenHub-Leiste am unteren Rand der App anzeigen** (standardmäßig deaktiviert) fügt eine Leiste hinzu, die durch diese geht. Beides sind
  einfache Links: nichts wird geladen oder gesendet, bis Sie auf einen klicken.

## Wo sie ihre Daten ablegt

- **Windows:** Alles, was die App speichert, befindet sich in einem Ordner Ihres Windows-Kontos: `C:\Users\<you>\aGolden\aGoldenCapture`:
  `Einstellungen` (seine Einstellungen, die Verlaufsliste, Entwürfe unvollständiger Bearbeitungen, Ihr Claude API-Schlüssel, falls Sie einen hinzufügen), `Dateien` (Ihre Aufnahmen, es sei denn, Sie wählen in Einstellungen → Dateien einen anderen Ordner) und, falls die App ein Hilfsprogramm benötigt, `bin` (vor jedem Start anhand seines
  SHA-256 geprüft; nichts wird aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann darauf zugreifen, sodass jedes Konto
  auf einem gemeinsam genutzten PC sein eigenes hat.
- **Linux:** Das Gleiche, in `~/aGolden/aGoldenCapture`.
- **Die .exe (oder AppImage) kann in jedem Ordner liegen** und Sie können sie jederzeit verschieben: Nichts hängt davon ab, wo sie sich befindet. Sie bewegt sich niemals
  von selbst.
- **Von einer früheren Version:** Ihre Einstellungen werden einmal von `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`) hierher verschoben;
  der alte Ordner wird erst nach der Überprüfung der Kopie entfernt. Ein Ordner für Dateien, den eine frühere Version verwendet hat und der noch Dateien enthält, wird weiterhin verwendet (nichts bewegt sich von selbst). **Einstellungen → Dateien** zeigt diesen Ordner dann als *(älterer Standard, noch in Verwendung)* mit einer Schaltfläche **In den aGolden-Ordner verschieben**: Es wird gefragt, ob die Aufnahmen, die die App dort gespeichert hat, verschoben werden sollen
  (**Verschieben** / **Dort belassen**; alles andere in diesem Ordner bleibt erhalten), und neue Aufnahmen werden dann in `Dateien` gespeichert.
- **Schlüssel (Ihr Claude API-Schlüssel) werden verschlüsselt gespeichert:** Unter Windows mit dem eigenen Schutz von Windows für Ihr Konto (DPAPI), unter Linux im
  System-Schlüsselbund (ohne Schlüsselbund: nur während der Ausführung der App, sodass Sie ihn beim nächsten Mal erneut eingeben müssen).
  Ein Schlüssel, der in einer früheren Version im Klartext gespeichert wurde, wird beim ersten Lesen verschlüsselt.

**Einstellungen → Dateien → Ändern…** wählt einen anderen Ordner aus; **Standard verwenden** kehrt zurück. Wenn Sie ihn ändern, fragt die App, ob die bereits gespeicherten Inhalte verschoben werden sollen: Nur die Aufnahmen, die sie dort gespeichert hat (die in ihrem Verlauf), werden verschoben; alles andere in diesem Ordner bleibt erhalten, und wenn sich nichts von ihr darin befindet, wird nichts abgefragt. Einstellungen → **Ordner dieser App** → **Öffnen** zeigt, wo sich die App selbst befindet.

## Was auf Ihrem Computer geschrieben wird

Während die App ausgeführt wird, sucht sie etwa zweimal pro Sekunde in ihrem eigenen `Settings`-Ordner nach zwei kleinen Notizdateien: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) vor dem Aktualisieren, Deinstallieren oder Schließen der App oder von einer zweiten Kopie dieser App hinterlassen wird, wenn Sie dort **Force close** wählen (die geöffnete Kopie schließt sich dann auf normalem Weg), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn Sie dort auf die App klicken, während sie bereits geöffnet ist (sie wird in den Vordergrund gebracht). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine verbleibende Notiz beim Start. Nichts wird online gesendet.

Ihre Aufnahmen in C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux: ~/aGolden/aGoldenCapture/Files; oder der von Ihnen gewählte Ordner; Screenshots nur, wenn **Keep it in the captures
folder** aktiviert ist); in ihrem `Settings`-Ordner: ihre Einstellungen, die Historienliste, Entwürfe unvollendeter Bearbeitungen, Ihr
Claude API-Schlüssel (nur, wenn Sie einen hinzufügen) und der Speicherort der von Ihnen mit "Datei auswählen…" gewählten Tools; während ein GIF oder eine Bearbeitung erstellt wird, ein
temporärer Ordner, der nach Abschluss gelöscht wird; Tool-Downloads in einem .downloads-Ordner innerhalb des gemeinsamen aGolden-Tools-Ordners (nach jedem Download geleert).

**Änderungen an Windows (Windows 11, nur mit Einstellungen → Hotkeys → Übernahme der Druck-Taste):** ein Wert in den Einstellungen Ihres Kontos, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, der mit Windows' eigenem `reg.exe` auf 0 gesetzt wird. Der vorherige Wert wird gespeichert und beim Deaktivieren des Schalters, sowie durch Zurücksetzen und Deinstallieren wiederhergestellt. Wenn Sie die App manuell löschen, während der Schalter aktiviert ist, deaktivieren Sie ihn zuerst oder setzen Sie diesen Wert selbst zurück (Windows-Einstellungen → Barrierefreiheit → Tastatur → *Verwenden Sie die Druck-Taste zum Öffnen der Bildschirmaufnahme*).

**Programme, die es startet (neu):** `reg.exe` (nur für diesen Schalter: liest, setzt oder entfernt diesen einen Wert). Sein eigener Helfer teilt Windows auch mit, dass sich diese Einstellung geändert hat, sodass die Druck-Taste sofort folgt.

## Pop-ups und Befehlsfenster

Jede Frage und Nachricht erscheint in einem eigenen Pop-up-Fenster im Look der App. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up-Fenster innerhalb der App informiert Sie vorher darüber, was passiert: während einer Aktualisierung (**Update auf v…**, **Erzwinge Update** oder **Sofort aktualisieren, wenn ich auf Nach Updates suchen drücke** – die eigene Eingabeaufforderung von Windows wartet, bis die App geschlossen ist, ersetzt die alte .exe-Datei durch die neue, öffnet die App erneut und schließt sich dann selbst) und für **App zurücksetzen** / **Deinstallieren** im Gefahrenbereich (es führt den Vorgang aus, sobald die App geschlossen wurde).

**Erzwungenes Schließen** (angeboten, wenn Sie eine zweite Kopie öffnen, während bereits eine geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Schließen verweigert, wird dies in einem Pop-up-Fenster angezeigt und Sie werden zuerst gefragt. Nur nach Bestätigung mit **Ja** startet die App einmalig Windows PowerShell ohne Fenster, um Windows nach Administratorrechten zu fragen (Windows zeigt eine eigene Abfrage an) und schließt diese Kopie; nichts anderes wird ausgeführt. **Nein** belässt alles beim Alten.

Die Frage **Beenden…?** (angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) verfügt über ein Kontrollkästchen **Nicht erneut fragen**: Wenn Sie dieses aktivieren und auf **Beenden** drücken, wird **Vor dem Beenden fragen** deaktiviert, und die Einstellungen können es wieder aktivieren. Kein anderes Pop-up-Fenster verfügt über ein solches Kontrollkästchen; der Gefahrenbereich und alles, was Dateien verschiebt oder löscht, fragen jedes Mal.

## Überprüfen Sie es selbst

- **Der Code:** alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/`).
- **Erstellt von GitHub:** jede Version wird von GitHub Actions aus diesem Code ([`.github/workflows/build.yml`](.github/workflows/build.yml)) auf den eigenen Maschinen von GitHub (Windows und Linux) erstellt; nichts wird manuell hochgeladen. Jede Version nennt den Commit und verlinkt zum genauen Build.
- **Signierte Bestätigungen:** GitHub signiert einen Datensatz, der angibt, welcher Build welche Datei erstellt hat. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 und VirusTotal:** Jede Version listet den SHA-256-Hash jeder Datei auf und verlinkt zum VirusTotal-Scan (ca. 70 Antiviren-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Protokolle oder Berichte gesendet werden.

## Entfernen

> ⚠️ **App zurücksetzen** und **Deinstallieren** können nicht rückgängig gemacht werden: Sie löschen Ihren Erfassungsverlauf, Entwürfe unvollendeter Bearbeitungen und deren Einstellungen, einschließlich Ihres Claude API-Schlüssels. **Gespeicherte Dateien bleiben** erhalten, es sei denn, Sie aktivieren das Kontrollkästchen unten.

**In der App:** Einstellungen → **Gefahrenbereich** (dunkelrot, zusammengeklappt, bis Sie ihn öffnen). Drücken Sie dreimal auf eine Schaltfläche, dann fragt die App noch einmal nach und zeigt genau an, was gelöscht und was beibehalten wird; nichts passiert, bis Sie Ja sagen.

- **App zurücksetzen** leert ihren `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt ihre `Settings`- und `bin`-Ordner, ihre Verknüpfungen und beim Start von Windows (Linux: bei der Anmeldung), und zeigt Ihnen dann,
  wo sich die .exe-Datei befindet (sie wird ebenfalls gelöscht, aber nur, wenn sie sich im Ordner der App befindet; andernfalls löschen Sie sie selbst).
  **Gespeicherte Aufnahmen bleiben** erhalten, es sei denn, Sie aktivieren **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig deaktiviert). Ein Ordner, den Sie selbst ausgewählt haben, bleibt immer erhalten. Der Ordner der App wird nur gelöscht, wenn sich nichts mehr darin befindet.
- Beides setzt die Windows-Einstellung *Verwende die Druck-Taste, um den Bildschirmausschnitt zu öffnen* zurück, falls die App sie geändert hat.

**Manuell:**

**Windows:** Schließen Sie sie (auch aus dem Infobereich) und löschen Sie `aGoldenCapture.exe` dort, wo Sie sie abgelegt haben, dann `C:\Users\<you>\aGolden\aGoldenCapture`
(ihr `Files`-Ordner enthält, was Sie gespeichert haben: behalten Sie ihn, wenn Sie ihn möchten). Wenn Sie *Beim Start von Windows starten* aktiviert haben, deaktivieren Sie es zuerst. Wenn Sie *Druck-Taste übernehmen* aktiviert haben, deaktivieren Sie es zuerst ebenfalls. Tools, die Sie mit *Holen Sie es sich* erhalten haben, befinden sich in `%LOCALAPPDATA%\aGolden tools` (andere aGolden-Apps verwenden sie ebenfalls: löschen Sie sie nur, wenn keine sie benötigt).

**Linux:** Schließen Sie sie (auch aus dem Infobereich) und löschen Sie `aGoldenCapture.AppImage`, dann `~/aGolden/aGoldenCapture`. Wenn Sie *Beim Anmelden starten* aktiviert haben,
deaktivieren Sie es zuerst (oder löschen Sie seine Datei in `~/.config/autostart`). Ein Schlüssel, der in Ihrem System-Schlüsselbund gespeichert ist, bleibt dort, bis Sie ihn mit der Schlüsselbund-App Ihres Desktops entfernen. Tools befinden sich in `~/.local/share/aGolden tools`.

## Lizenzen

ffmpeg und gifski sind nicht Teil der App: Sie erhalten sie selbst von ihren jeweiligen Entwicklern unter deren jeweiligen Lizenzen (ffmpeg: GPL in BtbN's Builds; gifski: AGPL-3.0). Die Lizenzdatei eines Tools wird neben ihm im Ordner der App gespeichert, wenn sein
Download eine Lizenzdatei enthält.

## Was hat sich geändert

Siehe [CHANGELOG.md](CHANGELOG.md).

## Lizenz

MIT, siehe [LICENSE](LICENSE) (ffmpeg und gifski haben ihre eigenen Lizenzen, siehe oben). Ein Hobbyprojekt, das wie es ist bereitgestellt wird, ohne jegliche Garantie.
