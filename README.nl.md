<!-- source-sha256: 9c4f0a62793081786f3f9a848f2dee94fd544ee220d5734231cb7138d6b802ca -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCapture" width="100%"></p>

# aGoldenCapture

Screenshots, schermopnames en een editor, in de stijl van ShareX. Voor Windows en Linux. Alles blijft op je
computer: er wordt niets geüpload.

- **Capture:** een regio (sleep een gebied; op Windows, klik op een venster en de selectie past zich daarop aan), een vast ingesteld gebied (hetzelfde gebied elke keer), het actieve venster (Windows), het volledige scherm, of vanaf het klembord. Een vergrootglas toont de exacte pixel.
- **Record** het scherm of een gebied als MP4-video (met het geluid van de computer als je dit inschakelt), pauzeer en hervat het, of **Record GIF**: de opname wordt op je computer omgezet in een GIF.
- **Keep aGoldenCapture out of captures** (Instellingen → Opnemen, standaard uit): net als OBS blijft het venster open, maar verschijnt het nooit in screenshots of opnames, ook niet in captures of schermaandelen van andere apps. Deze versie schakelt het een keer uit wanneer het voor het eerst wordt geopend, ook als je het eerder had ingeschakeld.
- **Tools:** kies een kleur (kopieert de code), lees een QR-code, tekst van het scherm (de eigen tekstherkenning van Windows, alleen op Windows).
- **De editor:** bijsnijden, pijlen, lijnen, vakken, cirkels, pen, marker, tekst, genummerde stappen, vervagen en pixeleren, met lagen, ongedaan maken en opnieuw uitvoeren. Vervolgens Opslaan, Opslaan als, Kopiëren, of Pin (houdt het boven alles).
- **De video / GIF-editor:** knip een opname in delen, verwijder of herschik ze, bijsnijden, formaat, snelheid, omkeren, met of zonder geluid, en sla daarna een MP4- of GIF-kopie op (het origineel wordt nooit gewijzigd).
- **Geschiedenis** toont alles wat op deze computer is vastgelegd, met Concepten voor bewerkingen die je hebt opgeslagen om later af te maken. **Zoek de woorden in mijn screenshots** (Windows, uit): de eigen tekstherkenning van Windows leest elk beeld een keer, op deze computer, zodat de zoekfunctie in Geschiedenis ze vindt op basis van wat ze tonen.
- **Scrollende capture (Windows):** kies een gebied, druk op Start, en de app draait zelf met de muiswiel over het gebied en voegt de weergaven samen tot één lang beeld (het stuurt nooit toetsen of klikken door).
- **Volledig scherm:** alle schermen in één beeld, of de monitor die je kiest (of de monitor waarop de muis zich bevindt).
- **Opnames:** je microfoon (gemengd met het geluid van de computer) en je webcam in een ronde bel, beide uit; verplaats en pas het formaat van het opnamegebied aan.
- **Maak het mooi** (een achtergrond, ruimte eromheen, afgeronde hoeken, een schaduw, een kader) en **Point out** (een schijnwerper, een vergrootglas) in de editor.
- **Volledige pagina (Brave en andere Chromium-browsers, uit):** een browserextensie tekent een hele webpagina en geeft deze door aan de app. Instellingen → Browserextensie (Volledige pagina) → **Laat de browserextensie pagina's doorgeven aan de app** begint uit; als ingeschakeld, schrijft de app de extensie naar `C:\Users\<you>\aGolden\aGoldenCapture\extension` en luistert alleen op deze computer (`127.0.0.1`, poorten 47613–47616 of een vrije poort), en maakt alleen een foto van de extensie met de sleutel die de app heeft gegeven. Jij laadt het zelf (brave://extensions → Developer mode → Load unpacked).
- **Back-up (optioneel, uit):** kopieën van de instellingen van deze app op de locaties die je kiest: een map (mappen van OneDrive, Google Drive en Dropbox werken ook), een USB-stick, of WebDAV / Nextcloud (een adres dat je intypt). Je sleutels komen alleen in een kopie als je deze vergrendelt met een wachtwoord (AES-256-GCM).
- **Instellingen → Logs:** de app bewaart een korte lijst met zijn eigen fouten alleen op deze computer (`Settings\logs\errors.txt`, maximaal 512 KB); er wordt niets verzonden. **Exporteer mijn logs** bewaart een kopie met je gebruikersnaam, de naam van deze computer, je thuismap, e-mail- en internetadressen en sleutels eruit gehaald, en toont deze voordat je hem opslaat.
- **✨ AI (optioneel, uit: Instellingen → AI/Internet begint op Uit).** In de editor: kopieer de tekst in een beeld, vertaal het, leg het uit, geef het een naam, of **Verberg persoonlijke informatie** (vervagt namen, e-mailadressen, nummers en gezichten die het vindt). Wie antwoordt is aan jou: **Claude** (je eigen sleutel, `api.anthropic.com`), **OpenRouter** (je eigen sleutel, `openrouter.ai`; gratis modellen worden uitgevoerd door providers die wat je verstuurt mogelijk bewaren, en de kaart zegt dit), **Andere service** (elk OpenAI-compatibel adres en sleutel dat je intypt) of **Op deze PC** (Ollama op `127.0.0.1:11434`: niets verlaat je computer). Elke kaart zegt waar het naartoe gaat en wat er wordt verzonden.
- **AI blijft onzichtbaar totdat je het wilt.** Instellingen → **Toon AI-functies** begint uit: totdat je het inschakelt, wordt er nergens in de app iets over AI getoond, zijn alle AI-instellingen uit, en wordt er nooit iets naar een AI verzonden.
- **Er is niets standaard ingeschakeld.** Elke schakelaar in Instellingen begint uit, en er is geen sneltoets ingesteld: kies de jouwe in Instellingen → Sneltoetsen (bijvoorbeeld `Ctrl+PrintScreen` voor een regio).
- **Waar een screenshot naartoe gaat:** met alle "Na een screenshot"-schakelaars uit, verschijnt het venster van de app en staat de nieuwe screenshot onder **Laatste** en in **Geschiedenis**, gemarkeerd als "niet opgeslagen", met een **Opslaan**-knop. Een die je niet opslaat, wordt verwijderd wanneer de app sluit; schakel **Bewaar in de captures map** in om ze allemaal te bewaren (in de captures map: C:\Users\<you>\aGolden\aGoldenCapture\Files).

Op Windows 11, als de `PrintScreen`-sneltoets de eigen Snipping Tool van Windows opent, biedt Instellingen aan om de toets over te dragen aan aGoldenCapture (het schakelt Instellingen → Toegankelijkheid → Toetsenbord → "Gebruik de Print screen-toets om schermopname te openen" uit).
**Instellingen → Sneltoetsen → Neem de Print Screen-toets over** (Windows 11, standaard uit) doet dat definitief: het schakelt dezelfde Windows-instelling uit (met `reg.exe`, in de instellingen van je eigen account) en de gewone Print screen-toets doet wat je kiest (standaard een regio). Wat de instelling was, wordt bewaard en teruggezet als je de schakelaar uitzet, en bij Herstel en Verwijderen. Elke keer dat het die instelling wijzigt, wordt Windows verteld dat de toetsenbordinstellingen zijn gewijzigd (hetzelfde bericht dat de eigen Instellingen-pagina van Windows verstuurt, vanuit het hulpprogramma van de app), zodat Print screen direct reageert; als het gereedschap van Windows nog steeds opent (of niet terugkomt), meld je dan een keer uit bij Windows en weer aan. Als aGoldenCapture niet draait, doet Print screen niets. **Open de Windows instelling** daaronder opent die pagina van Windows Instellingen, zodat je hem zelf kunt omschakelen of controleren.
**Instellingen → Sneltoetsen → Herstel de sneltoetsen** is voor als een opname-toets niets meer doet: het stopt een opname die vast is blijven hangen (nooit een lopende opname) en pakt de toetsen opnieuw, zonder de app te sluiten. De app doet dit ook zelf: als een opname-toets wordt ingedrukt en een opname al 20 seconden vast zit (geen picker op het scherm, geen opname), wordt de vastzittende opname verbroken en start de nieuwe opname; een toets die het niet kon overnemen, wordt om de 15 seconden opnieuw gevraagd. Een open picker of een opname wordt hierdoor nooit afgebroken. Er wordt niets opgeslagen of verzonden door beide.
Op Linux laten sommige bureaubladen (de meeste Wayland-bureaubladen) apps geen sneltoetsen gebruiken of het scherm vastleggen zonder te vragen: gebruik de knoppen in de app, of het tray-icoon.

## Talen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Alle talen behalve English zijn vertaald met een lokaal AI-model en vervolgens
gecontroleerd: enkele regels kunnen in het Engels blijven of wat stijf overkomen. Correcties zijn welkom (open een issue).

De app opent in de taal van je apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Language** wijzigt dit op elk moment: een menu dat je kunt vouwen, met een zoekvak, waarbij elke taal in zijn eigen naam is geschreven. Alle tekst zit in de app zelf (`web/lang/`): er wordt niets online vertaald en er wordt niets gedownload.

## Speciale dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Vastleggen"></a><br><b>Vastleggen</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Instellingen (allemaal uit, geen sneltoetsen, verzonnen paden)"></a><br><b>Instellingen (allemaal uit, geen sneltoetsen, verzonnen paden)</b></td></tr>
</table>

<sub>De schermafbeeldingen zijn de eigen interface van de app, gemaakt met deze code, opgenomen in een voorbeeldmodus. De weergegeven paden en bestanden zijn verzonnen (`C:\Users\You\…`).</sub>

## Eerste start

De eerste keer dat je het opent (en een keer na een update), gaat een korte **Start setup** door elke instelling, scherm voor scherm. Er verandert niets tenzij jij het verandert; **Start setup overslaan** laat alles zoals het is, en Instellingen → Start setup → **Start setup opnieuw uitvoeren** toont het opnieuw. **Vragen bij afsluiten** (Instellingen, uit) zorgt ervoor dat X en Afsluiten eerst vragen.

## De tools

Screenshots hebben niets anders nodig. **Neem GIF op** en de **video / GIF-editor** gebruiken twee gratis tools, opgesomd in
**Instellingen → Tools** met of ze gevonden zijn en waarvoor ze dienen:

- **ffmpeg** (nodig voor die twee). Op Windows downloadt **Downloaden** de ffmpeg-build van BtbN
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)). Op Linux installeer je het met `sudo apt install ffmpeg`.
- **gifski** (optioneel, de best ogende GIF's; zonder maakt ffmpeg ze). **Downloaden** (Windows en Linux) downloadt
  het van [gifski's GitHub releases](https://github.com/ImageOptim/gifski).

Downloaden werkt alleen wanneer je erop drukt, en alleen nadat je hebt opgegeven welk bestand, hoe groot, en van waar. Het bestand wordt eerst
gecontroleerd tegen de SHA-256 die GitHub ervoor geeft, en daarna geplaatst in de gedeelde aGolden tools-map (er wordt niets in het systeem geïnstalleerd).
De downloads gaan naar een .downloads-map binnen de gedeelde aGolden tools-map, die na elke download wordt geleegd. Elke tool heeft ook een **De website** knop.

Tools die je via **Downloaden** krijgt, worden in één map bewaard, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden-apps gebruiken dezelfde map, dus een tool die je in één van hen hebt gedownload, wordt door de anderen gevonden: download het één keer. Eerst wordt daar naar gekeken, daarna naar het bestand dat je hebt gekozen, de gebruikelijke installatiemappen en PATH.

Heb je al een tool ergens anders? De app vindt het ook in de gebruikelijke installatiemappen (nieuwste versie eerst), in de mappen van winget, Chocolatey en Scoop, en op je PATH. Of druk op **Kies een bestand…** om naar je kopie te wijzen (alleen op dit apparaat onthouden; **Vergeet mijn keuze** ongedaan maakt dit). Het kijkt nooit in de eigen mappen van andere apps. Als een tool ontbreekt, zeggen Neem GIF op en de editor welke, in plaats van te falen.

## Voer het niet uit als beheerder

aGoldenCapture heeft geen beheerdersrechten nodig en [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) biedt niet langer aan om het als beheerder te openen. Als je het op die manier zelf opent (rechtermuisknop → Uitvoeren als beheerder), **werkt het opnemen van een video of GIF niet**: Windows weigert het scherm over te dragen aan de opnamefunctie van een programma dat als beheerder wordt uitgevoerd (een beperking van de engine waarop de app is gebouwd; schermafbeeldingen zijn niet beïnvloed). De app geeft dit aan wanneer het gebeurt: sluit het, open het op de normale manier en neem opnieuw op.
Wanneer opnames worden gesorteerd op programma, wordt een programma dat zelf als beheerder wordt uitgevoerd aangeduid met de bestandsnaam.

## Install

Download het nieuwste bestand van [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases):

- **Windows:** `aGoldenCapture.exe` (niets te installeren).
- **Linux:** `aGoldenCapture.AppImage`: geef het toestemming om als programma te draaien (`chmod +x`), en start het daarna.

De app controleert op updates alleen wanneer je dat vraagt (Instellingen → Check for updates), of elke keer dat hij opent als je dat aanzet. Een nieuwe versie die hij vindt, wordt alleen geïnstalleerd wanneer je op Bijwerken drukt, tenzij je **Install right away when I press Check for updates** aanzet (Instellingen → Updates, standaard uit).

Het .exe- en het AppImage-bestand draaien vanuit elke map waarin je ze plaatst, en je kunt ze op elk moment verplaatsen: wat de app bewaart, staat in
zijn eigen map (zie [Where it keeps things](#where-it-keeps-things)), nooit ernaast.

## Wat het via internet verstuurt

Op zich: niets. Er wordt niets van internet geladen wanneer het opent (de spellingcontrole staat uit). Je schermafbeeldingen en
opnames verlaten je computer nooit. **Tekst van het scherm** gebruikt de eigen tekstherkenning van Windows en **Lees een QR-code**
gebruikt een QR-lezer in de app: beide werken alleen op je computer en gaan nooit online (een QR-code met een link opent deze alleen
als je op de melding klikt).

- **✨ AI** (alleen als je er een kiest, de sleutel toevoegt en het in de editor gebruikt): de afbeelding in de editor (verkleind) en wat je vroeg gaan naar de AI die je hebt gekozen: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), het adres dat je hebt ingetypt (Andere service), of nergens buiten deze computer (Op deze PC, `127.0.0.1:11434`). **Test** en **Vernieuwen** vragen die service om de lijst met modellen.
- **Back-up naar WebDAV / Nextcloud (alleen als je die locatie toevoegt):** de kopie van de instellingen gaat naar het adres dat je hebt ingetypt, met de gebruikersnaam en het app-wachtwoord dat je hebt gegeven.
- **Volledige pagina:** niet het internet: met de schakelaar aan luistert de app op `127.0.0.1` naar de extensie in je eigen browser, alleen op deze computer.
- **Downloaden** (alleen als je erop drukt en ja zegt): vraagt de GitHub-releasepagina van dat hulpmiddel (api.github.com) om de nieuwste
  versie, en downloadt daarna dat ene bestand.
- **Controleren op updates:** vraagt de Releases-pagina van deze repository om de nieuwste versie.
- **De website:** opent de website van het hulpmiddel in je browser, alleen als je erop klikt.
- **De aGoldenHub-kaart en -balk** (Instellingen → aGoldenHub): de kaart toont een van de andere openbare aGolden-apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub-balk onderaan de app** (standaard uit) voegt een balk toe die door deze heen gaat. Beide zijn
  gewone links: er wordt niets geladen of verzonden totdat je erop klikt.

## Waar het dingen bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenCapture`:
  `Settings` (de instellingen, de geschiedenislijst, concepten van onafgemaakte bewerkingen, je AI-sleutels als je er welke toevoegt, de foutenlijst in `logs`, back-upkopieën die op deze computer worden bewaard), `extension` (alleen als de Full-page-schakelaar aan staat), `Files` (je captures, tenzij je in Instellingen → Bestanden een andere map kiest) en, als de app een hulpprogramma nodig heeft, `bin` (voor elke start gecontroleerd op basis van de SHA-256; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan deze openen, dus elk account op een gedeelde PC heeft de zijne.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenCapture`.
- **De .exe (of AppImage) kan in elke map staan** en je kunt deze op elk moment verplaatsen: niets hangt af van de locatie. Hij verplaatst zichzelf nooit.
- **Kom je van een eerdere versie:** de instellingen worden een keer hierheen verplaatst vanuit `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`);
  de oude map wordt alleen verwijderd nadat de kopie is gecontroleerd. Een bestandenmap die een eerdere versie gebruikte en die nog steeds
  bestanden bevat, blijft in gebruik (niets verplaatst zichzelf). **Instellingen → Bestanden** toont die map dan als *(oudere standaard, nog
  in gebruik)* met een knop **Verplaatsen naar de aGolden-map**: het vraagt of je de captures die de app daar heeft opgeslagen wilt verplaatsen
  (**Verplaatsen** / **Laten waar ze zijn**; alles anders in die map blijft), en nieuwe captures gaan dan naar `Files`.
- **Sleutels (je AI-sleutels) worden versleuteld bewaard:** op Windows met de eigen bescherming van Windows voor je account (DPAPI), op Linux in de
  systeemkeyring (zonder keyring: alleen terwijl de app draait, dus je voert deze de volgende keer opnieuw in).
  Een sleutel die een eerdere versie in platte tekst bewaarde, wordt versleuteld de eerste keer dat deze wordt gelezen.

**Instellingen → Bestanden → Wijzigen…** kiest een andere map; **Standaard gebruiken** gaat terug. Als je dit wijzigt, vraagt de app of je wat al is opgeslagen wilt verplaatsen: alleen de captures die het daar heeft opgeslagen (degenen in de Geschiedenis) worden verplaatst; alles anders in die map blijft, en als er niets van de app zelf is, wordt er niets gevraagd. Instellingen → **Map van deze app** → **Openen** toont waar de app zelf staat.

## Wat het op je computer schrijft

Terwijl de app draait, kijkt het ongeveer twee keer per seconde naar twee kleine notitiebestanden in de eigen `Instellingen`-map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat het de app bijwerkt, deinstalleert of sluit, of door een tweede kopie van deze app wanneer je **Force close** kiest (de open kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer je de app daar klikt terwijl deze al open is (het komt dan naar voren). De app verwijdert het notitie en leest niets uit; het verwijdert ook een overgebleven notitie bij het opstarten. Er gaat niets online.

Je opnames in C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux: ~/aGolden/aGoldenCapture/Files; of de map die je kiest; alleen schermafbeeldingen wanneer **Keep it in the captures
folder** aan staat); in de `Instellingen`-map: de instellingen, de geschiedenislijst, concepten van onafgemaakte bewerkingen, je AI-sleutels (alleen als je er enige toevoegt), de foutenlijst (`logs\errors.txt`) en de locatie van de tools die je hebt gekozen met Kies een bestand…; tijdens het maken van een GIF of bewerking, een eigen tijdelijke map, verwijderd wanneer het klaar is; tooldownloads in een .downloads-map binnen de gedeelde aGolden-toolsmap (geleegd na elk).

**Wijzigingen aan Windows (Windows 11, alleen met Instellingen → Sneltoetsen → Neem de Print Screen-toets over aan):** één waarde in de instellingen van je eigen account, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, ingesteld op 0 met de eigen `reg.exe` van Windows. Wat het daarvoor was, wordt bewaard en teruggezet wanneer je de schakelaar uitzet, en door Reset en Uninstall. Als je de app handmatig verwijdert terwijl de schakelaar aan staat, zet deze dan eerst uit, of stel die waarde zelf terug (Windows Instellingen → Toegankelijkheid → Toetsenbord → *Gebruik de Print screen-toets om schermafbeelding te openen*).

**Programma's die het startt (nieuw):** `reg.exe` (alleen voor die schakelaar: leest, stelt of verwijdert die ene waarde). De eigen helper van de app vertelt Windows ook dat die instelling is gewijzigd, zodat Print screen direct reageert.

## Pop-ups and command windows

Elke vraag en bericht is een eigen pop-up van de app, in zijn eigen stijl. Een commando-venster verschijnt alleen in twee gevallen, en een pop-up in de app zegt dit eerst, met wat het doet: terwijl een update wordt geïnstalleerd (**Update to v…**, **Force update**, of **Install right away when I press Check for updates**: het eigen commando-venster van Windows wacht tot de app is gesloten, plaatst de nieuwe versie in plaats van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **Reset the app** / **Uninstall** in de Danger zone (het voltooit het werk nadat de app is gesloten).

**Force close** (aangeboden als je een tweede kopie opent terwijl er al één open is): als de open kopie als beheerder draait en Windows het sluiten weigert, zegt een pop-up dit en vraagt het eerst. Pas na **Yes** start de app Windows PowerShell één keer, zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en die kopie te sluiten; er wordt niets anders uitgevoerd. **No** laat alles zoals het is.

De vraag **Quit …?** (getoond als **Ask before quitting** aan staat) heeft een **Don't ask again**-vakje: als je dit aanvinkt en op **Quit** drukt, wordt **Ask before quitting** uitgeschakeld, en Instellingen schakelt het weer in. Geen andere pop-up heeft zo'n vakje; de Danger zone en alles wat bestanden verplaatst of verwijdert, vraagt elke keer.

## Zelf controleren

- **De code:** alles wat de app uitvoert, staat in deze repo (`desktop/` en `web/`).
- **Gebouwd door GitHub:** elke release wordt door GitHub Actions gemaakt uit deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub (Windows en Linux); er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende attestaties:** GitHub ondertekent een record van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 en VirusTotal:** elke release bevat de SHA-256 van elk bestand en een link naar de VirusTotal-scan (ongeveer 70 antivirus-engines).
- **Geen logserver:** de app heeft geen adres waarnaar logs of rapporten worden verzonden.

## Het verwijderen

> ⚠️ **De app resetten** en **Verwijderen** kunnen niet ongedaan worden gemaakt: ze verwijderen je opnamegeschiedenis, concepten van onvoltooide bewerkingen en de instellingen, inclusief je Claude API-sleutel. **Bestanden die je hebt opgeslagen blijven behouden**, tenzij je het vakje hieronder aanvinkt.

**Via de app:** Instellingen → **Gevarenzone** (donkerrood, ingeklapt tot je het opent). Druk drie keer op een knop, waarna de app
nogmaals vraagt en precies toont wat er gaat en wat blijft; er gebeurt niets tenzij je Ja zegt.

- **De app resetten** leegt de `Settings`-map en opent deze opnieuw.
- **Verwijderen** verwijdert de `Settings`- en `bin`-mappen, de snelkoppelingen en het opstarten met Windows (Linux: bij het inloggen), en vertelt je
  waar de .exe zich bevindt (deze wordt alleen ook verwijderd als deze zich in de map van de app bevindt; anders verwijder je deze zelf).
  **Opgeslagen opnames blijven behouden**, tenzij je **Verwijder ook mijn opgeslagen bestanden (N bestanden, X MB)** aanvinkt (standaard niet aangevinkt). Een map die
  je zelf hebt gekozen, blijft altijd behouden. De map van de app wordt alleen verwijderd als er niets meer in zit.
- Beide zetten eerst de Windows-instelling *Gebruik de Print Screen-toets om schermopname te openen* terug als de app deze heeft gewijzigd.

**Handmatig:**

**Windows:** Sluit de app (ook via het systeemvak) en verwijder `aGoldenCapture.exe` waar je deze ook hebt geplaatst, daarna `C:\Users\<you>\aGolden\aGoldenCapture`
(de `Files`-map bevat wat je hebt opgeslagen: behoud deze als je dat wilt). Als je *Start met Windows* hebt ingeschakeld, schakel dit eerst uit. Als je *Neem de Print Screen-toets over* hebt ingeschakeld, schakel dit ook eerst uit. De gereedschappen die je via *Downloaden* hebt verkregen, bevinden zich in `%LOCALAPPDATA%\aGolden tools` (andere aGolden-apps gebruiken deze ook: verwijder deze map alleen als geen van hen ze nodig heeft).

**Linux:** Sluit de app (ook via het systeemvak) en verwijder `aGoldenCapture.AppImage`, daarna `~/aGolden/aGoldenCapture`. Als je *Start wanneer ik inlog* hebt ingeschakeld,
schakel dit eerst uit (of verwijder het bestand in `~/.config/autostart`). Een sleutel die in je systeem-sleutelbos is opgeslagen, blijft daar totdat je deze verwijdert
met de sleutelbos-app van je bureaublad. De gereedschappen bevinden zich in `~/.local/share/aGolden tools`.

## Licenties

ffmpeg en gifski maken geen deel uit van de app: je krijgt ze zelf, van hun eigen makers, onder hun eigen licenties
(ffmpeg: GPL in de builds van BtbN; gifski: AGPL-3.0). Het licentiebestand van een tool wordt opgeslagen naast de tool in de map van de app als de
download er een bevat.

## Wat is er veranderd

Zie [CHANGELOG.md](CHANGELOG.md). In de app: **Instellingen → Idee voorstellen of bug melden** (opent deze pagina; de app zelf verstuurt niets).

## Licentie

MIT, zie [LICENSE](LICENSE) (ffmpeg en gifski hebben hun eigen licenties, hierboven). Een hobbyproject, verstrekt zoals het is, zonder garantie.
