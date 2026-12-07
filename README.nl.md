<!-- source-sha256: 4652ab602d19bf42b8f23ee36101dcc3a56f16f9e0b5f3689e1a5c722e642231 -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

# aGoldenCapture

Schermafbeeldingen, schermopnames en een editor, in de stijl van ShareX. Voor Windows en Linux. Alles blijft op jouw
computer: er wordt niets geüpload.

- **Capture:** een gebied (sleep een gebied; op Windows klik je op een venster en de selectie snapt ernaar toe), een vast gebied (hetzelfde gebied elke keer), het actieve venster (Windows), het volledige scherm, of vanuit het klembord. Een vergrootglas toont de exacte pixel.
- **Record** het scherm of een gebied als een MP4-video (met het geluid van de computer als je het inschakelt), pauzeer en hervat het, of **Record GIF**: de opname wordt omgezet in een GIF op je computer.
- **Houd aGoldenCapture buiten captures** (Instellingen → Opname, standaard uit): zoals OBS blijft het venster open, maar verschijnt het nooit in screenshots of opnames, ook niet in captures of schermdelingen van andere apps. Deze versie schakelt het één keer uit bij het eerste openen, ook als het al aan stond.
- **Tools:** kies een kleur (kopieert de code), lees een QR-code, tekst van het scherm (Windows' eigen tekstherkenning, Windows only).
- **De editor:** bijsnijden, pijlen, lijnen, vakken, cirkels, pen, markeerstift, tekst, genummerde stappen, vervagen en pixeleren, met lagen, ongedoen en opnieuw doen. Bewaar, Bewaar als, Kopieer, of Vastzetten (houdt het boven alles).
- **De video / GIF editor:** knip een opname in delen, verwijder of herschik ze, bijsnijden, grootte, snelheid, omkeren, met of zonder geluid, en bewaar dan een MP4- of GIF-kopie (de originele wordt nooit gewijzigd).
- **History** toont alles wat op deze computer is vastgelegd, met Concepten voor bewerkingen die je wilt afmaken.
- **✨ Claude** (optioneel, uit: Instellingen → Claude, met je eigen Claude API-sleutel): kopieer de tekst in een afbeelding in de editor, vertaal het, leg het uit, benoem het, of **Verberg persoonlijke informatie** (vervaagt namen, e-mails, nummers en gezichten die het vindt). Je betaalt Anthropic per verzoek.
- **AI blijft uit het zicht totdat je het wilt.** Instellingen → **Toon AI-functies** staat standaard uit: totdat je het inschakelt, verschijnt er nergens AI in de app, staat elke AI-instelling uit en wordt er nooit iets naar een AI gestuurd.
- **Niets staat standaard aan.** Elke schakelaar in Instellingen staat standaard uit en er is geen sneltoets ingesteld: kies de jouwe in Instellingen → Sneltoetsen (bijvoorbeeld `Ctrl+PrintScreen` voor een gebied).
- **Waar een screenshot naartoe gaat:** met elke "Na een screenshot" schakelaar uit, verschijnt het app-venster en staat de nieuwe screenshot onder **Laatste** en in **History**, gemarkeerd als "niet opgeslagen", met een **Bewaar** knop. Eén die je niet bewaart wordt verwijderd wanneer de app sluit; schakel **Bewaar het in de captures-map** in om alles te bewaren (in de captures-map: C:\Users\<you>\aGolden\aGoldenCapture\Files).

On Windows 11, als de `PrintScreen` sneltoets de eigen Snipping Tool van Windows opent, biedt Instellingen de mogelijkheid om de toets over te dragen aan
aGoldenCapture (het schakelt Instellingen → Toegankelijkheid → Toetsenbord → "Gebruik de Print Screen-toets om schermopnames te openen" uit).
**Instellingen → Sneltoetsen → Neem de Print Screen-toets over** (Windows 11, standaard uit) doet dit definitief: het schakelt dezelfde
Windows-instelling uit (met `reg.exe`, in de instellingen van je eigen account) en de simpele Print Screen-toets doet wat jij kiest
(standaard een regio). De oorspronkelijke instelling wordt bewaard en teruggezet wanneer je de schakelaar uitschakelt, en door Reset en
Uninstall. Elke keer dat deze instelling wordt gewijzigd, wordt Windows geïnformeerd dat de toetsenbordinstellingen zijn gewijzigd (hetzelfde bericht dat de eigen
Instellingen-pagina van Windows verzendt, via het helperprogramma van de app), zodat Print Screen direct reageert; als de tool van Windows nog steeds
opent (of niet terugkeert), meld je af bij Windows en weer aan. Terwijl aGoldenCapture niet actief is, doet Print Screen niets. **Open de Windows-instelling** eronder opent die pagina van de Windows-instellingen, om deze zelf in te schakelen of te controleren.
**Instellingen → Sneltoetsen → Reset de opnametoetsen** is voor wanneer een opnametoets niet meer werkt: het stopt een vastgelopen opname (nooit een opname die al bezig is) en neemt de toetsen opnieuw over, zonder de app te sluiten. De app doet dit ook zelf: wanneer een opnametoets wordt ingedrukt en een opname 20 seconden vastzit (geen selector op het scherm, geen opname), wordt de vastgelopen opname afgebroken en start de nieuwe opname; een toets die hij niet kon overnemen wordt
elke 15 seconden opnieuw aangevraagd. Een open selector of een opname wordt hier nooit door onderbroken. Er wordt niets opgeslagen of verzonden.
Op Linux laten sommige desktops (de meeste Wayland-desktops) apps geen sneltoetsen gebruiken of het scherm vastleggen zonder toestemming: gebruik de
knoppen in de app, of het systeemvakpictogram.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 en 繁體中文. Alle talen behalve Engels zijn vertaald met een lokaal AI-model en vervolgens gecontroleerd: enkele regels kunnen in het Engels blijven staan of een beetje stijf klinken. Correcties zijn welkom (open een issue).

De app opent in de taal van je apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt inklappen, met een zoekvak, waarbij elke taal in zijn eigen naam wordt geschreven. Alle tekst bevindt zich in de app zelf (`web/lang/`): er wordt niets online vertaald en er wordt niets gedownload.

## Speciale dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Capture"></a><br><b>Capture</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Settings (everything off, no hotkeys, made-up paths)"></a><br><b>Settings (everything off, no hotkeys, made-up paths)</b></td></tr>
</table>

<sub>De screenshots zijn de eigen interface van de app, gemaakt van deze code, genomen in een preview-modus. De weergegeven paden en bestanden zijn verzonnen (`C:\Users\You\…`).</sub>

## Eerste start

De eerste keer dat je het opent (en één keer na een update), doorloopt een korte **Startconfiguratie** elke instelling, één scherm per keer. Er verandert niets tenzij je het verandert; **Sla de startconfiguratie over** laat alles zoals het is, en Settings → Startconfiguratie → **Voer de startconfiguratie opnieuw uit** toont het opnieuw. **Vraag voor het afsluiten** (Settings, uit) zorgt ervoor dat de X en Afsluiten eerst om bevestiging vragen.

## De hulpprogramma's

Screenshots hebben niets meer nodig. **Record GIF** en de **video / GIF editor** gebruiken twee gratis tools, vermeld in
**Settings → Tools** met of ze gevonden zijn en waarvoor ze dienen:

- **ffmpeg** (nodig voor beide). Op Windows downloadt **Downloaden** de ffmpeg build van BtbN
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)). Op Linux installeer je het met `sudo apt install ffmpeg`.
- **gifski** (optioneel, de mooiste GIFs; zonder het maakt ffmpeg ze). **Downloaden** (Windows en Linux) downloadt
  het van [gifski's GitHub releases](https://github.com/ImageOptim/gifski).

Downloaden werkt alleen wanneer je erop drukt, en alleen nadat je het bestand, de grootte en de bron hebt aangegeven. Het bestand wordt eerst gecontroleerd
aan de hand van de SHA-256 die GitHub geeft, en vervolgens in de gedeelde aGolden tools map geplaatst (er wordt niets op het systeem geïnstalleerd).
De downloads gaan naar een .downloads map binnen de gedeelde aGolden tools map, die na elke download wordt geleegd. Elke tool heeft ook een **De website** knop.

Tools die je met **Downloaden** krijgt, worden in één map bewaard, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden apps gebruiken dezelfde map, dus een tool die je in één van hen hebt gekregen, wordt door de andere gevonden: download het één keer. Er wordt eerst hier gezocht, dan naar het gekozen bestand, de gebruikelijke installatiemappen en PATH.

Heb je een tool al ergens anders? De app vindt het ook in de gebruikelijke installatiemappen (nieuwste versie eerst), in de mappen van winget, Chocolatey en Scoop, en op je PATH. Of druk op **Kies een bestand…** om naar je kopie te wijzen (alleen op dit apparaat onthouden; **Mijn keuze vergeten** maakt het ongedaan). Het kijkt nooit in de eigen mappen van andere apps. Als een tool ontbreekt, zeggen Record GIF en de editor welke, in plaats van te falen.

## Voer het niet uit als administrator

aGoldenCapture heeft geen administratorrechten nodig, en [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) biedt niet langer aan om het als administrator te openen. Als je het zelf op die manier opent (rechtsklikken → Uitvoeren als administrator), **werkt het opnemen van een video of GIF niet**: Windows weigert het scherm af te staan aan de recorder van een programma dat als administrator draait (een beperking van de engine waarop de app is gebouwd; screenshots worden hier niet door beïnvloed). De app geeft dit aan wanneer het gebeurt: sluit het, open het op de normale manier en neem opnieuw op. Wanneer captures gesorteerd zijn op programma, wordt een programma dat zelf als administrator draait, aangeduid met de bestandsnaam.

## Install

Download het nieuwste bestand van [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases):

- **Windows:** `aGoldenCapture.exe` (niets te installeren).
- **Linux:** `aGoldenCapture.AppImage`: sta toe dat het als een programma draait (`chmod +x`), en start het dan.

De app controleert alleen op updates wanneer je erom vraagt (Instellingen → Controleer op updates), of elke keer dat het opent als je dat inschakelt. Een nieuwe versie die het vindt wordt alleen geïnstalleerd wanneer je op Bijwerken drukt, tenzij je **Automatisch installeren wanneer ik op Controleer op updates druk** (Instellingen → Updates, standaard uitgeschakeld) inschakelt.

De .exe en de AppImage draaien vanaf elke map waarin je ze plaatst, en je kunt ze op elk moment verplaatsen: de app bewaart alles in
zijn eigen map (zie [Waar het dingen bewaart](#where-it-keeps-things)), nooit ernaast.

## Wat het via het internet verstuurt

Op zichzelf: niets. Er wordt niets van het internet geladen wanneer het opent (de spellingcontrole staat uit). Je screenshots en
opnames verlaten nooit je computer. **Tekst van het scherm** gebruikt de eigen tekstherkenning van Windows en **Lees een QR-code**
gebruikt een QR-codelezer in de app: beide werken alleen op je computer en gaan nooit online (een QR-code met een link opent deze alleen als je op de melding klikt).

- **✨ Claude** (alleen als je het inschakelt, je sleutel toevoegt en het in de editor gebruikt): de afbeelding in de editor (verkleind) en wat je vroeg, worden met jouw sleutel naar de API van Anthropic gestuurd.
- **Downloaden** (alleen wanneer je erop drukt en 'ja' zegt): vraagt de GitHub release pagina van dat hulpmiddel (api.github.com) om de nieuwste
  versie, en downloadt dan dat ene bestand.
- **Controleer op updates:** vraagt de Releases pagina van deze repository om de nieuwste versie.
- **De website:** opent de website van het hulpmiddel in je browser, alleen wanneer je erop klikt.
- **De aGoldenHub kaart en balk** (Instellingen → aGoldenHub): de kaart toont een van de andere publieke aGolden apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub balk onderin de app** (standaard uitgeschakeld) voegt een balk toe die erdoorheen gaat. Beide zijn
  gewoon links: er wordt niets geladen of verstuurd totdat je op een klikt.

## Waar het dingen bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenCapture`:
  `Settings` (de instellingen, de geschiedenislijst, concepten van onvoltooide bewerkingen, je Claude API-sleutel als je die toevoegt), `Files` (je captures, tenzij je een andere map kiest in Instellingen → Files) en, als de app een helperprogramma nodig heeft, `bin` (gecontroleerd aan de hand van de
  SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan het openen, dus elk account
  op een gedeelde pc heeft zijn eigen.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenCapture`.
- **Het .exe (of AppImage) kan in elke map staan** en je kunt het op elk moment verplaatsen: er hangt niets af van waar het staat. Het verplaatst zichzelf nooit.
- **Van een eerdere versie:** de instellingen worden hier één keer verplaatst vanuit `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`);
  de oude map wordt pas verwijderd nadat de kopie is gecontroleerd. Een map met bestanden die een eerdere versie gebruikte en die nog bestanden bevat, blijft gebruikt worden (er wordt niets automatisch verplaatst). **Instellingen → Files** toont die map dan als *(oudere standaard, nog in gebruik)* met een **Verplaats naar de aGolden-map** knop: het vraagt of je de captures die de app daar heeft opgeslagen wilt verplaatsen (**Verplaats ze** / **Laat ze staan**; alles anders in die map blijft), en nieuwe captures gaan dan naar `Files`.
- **Sleutels (je Claude API-sleutel) worden versleuteld bewaard:** op Windows met de eigen bescherming van Windows voor je account (DPAPI), op Linux in de
  systeem keyring (zonder keyring: alleen terwijl de app draait, dus je voert hem de volgende keer opnieuw in).
  Een sleutel die in een eerdere versie in platte tekst werd bewaard, wordt de eerste keer dat hij wordt gelezen versleuteld.

**Instellingen → Files → Wijzigen…** kiest een andere map; **Gebruik de standaard** keert terug. Wanneer je het wijzigt, vraagt de app of je wilt verplaatsen wat er al is opgeslagen: alleen de captures die het daar heeft opgeslagen (degenen in de Geschiedenis) worden verplaatst; alles anders in die map blijft, en als er niets van de app zelf in staat, wordt er niets gevraagd. Instellingen → **Map van deze app** → **Openen** toont waar de app zelf staat.

## Wat er op je computer geschreven wordt

Terwijl de app draait, zoekt hij ongeveer twee keer per seconde naar twee kleine notitiebestanden in zijn eigen `Settings` map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat hij de app bijwerkt, deinstalleert of sluit, of door een tweede kopie van deze app wanneer je **Forceer sluiten** kiest (de geopende kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer je daar op de app klikt terwijl deze al open is (hij komt naar voren). De app verwijdert de notitie en leest er niets uit; hij verwijdert ook een achtergebleven bestand bij het opstarten. Er gaat niets online.

Je captures in C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux: ~/aGolden/aGoldenCapture/Files; of de map die je kiest; screenshots alleen wanneer **Bewaar in de captures map** is ingeschakeld); in zijn `Settings` map: zijn instellingen, de geschiedenislijst, concepten van onvoltooide bewerkingen, je
Claude API sleutel (alleen als je die toevoegt), en waar de tools die je koos met Kies een bestand… staan; terwijl een GIF of een bewerking wordt gemaakt, een
tijdelijke map van zichzelf, verwijderd wanneer het klaar is; tool downloads in een .downloads map binnen de gedeelde aGolden tools map (geleegd na elke download).

**Wijzigingen aan Windows (Windows 11, alleen met Instellingen → Sneltoetsen → Neem de Print screen toets over):** één waarde in de instellingen van je eigen account, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, ingesteld op 0 met Windows' eigen `reg.exe`. Wat het eerst was wordt bewaard en teruggezet wanneer je de schakelaar uitschakelt, en door Reset en Uninstall. Als je de app handmatig verwijdert terwijl de schakelaar aan staat, schakel hem dan eerst uit, of zet die waarde zelf terug (Windows Instellingen → Toegankelijkheid → Toetsenbord → *Gebruik de Print screen toets om schermopname te openen*).

**Programma's die het start (nieuw):** `reg.exe` (alleen voor die schakelaar: leest, stelt of verwijdert die ene waarde). Zijn eigen helper vertelt Windows ook dat die instelling is gewijzigd, zodat Print screen direct volgt.

## Pop-ups en opdrachtvensters

Elke vraag en bericht is de app's eigen pop-up, met een eigen uitstraling. Een opdrachtvenster verschijnt slechts in twee gevallen, en een pop-up in de app kondigt dit eerst aan, met wat het doet: tijdens een update (**Update naar v…**, **Geforceerde update**, of **Direct installeren wanneer ik op Controleer op updates druk**): de eigen opdrachtprompt van Windows wacht tot de app sluit, plaatst de nieuwe versie in plaats van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **App resetten** / **Verwijderen** in de Gevaarzone (het voltooit de taak zodra de app is gesloten).

**Geforceerd sluiten** (aangeboden wanneer je een tweede exemplaar opent terwijl er al één open staat): als het open exemplaar als administrator draait en Windows weigert het te sluiten, geeft een pop-up dit aan en vraagt het eerst. Pas na **Ja** start de app één keer Windows PowerShell zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en dat exemplaar te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

De vraag **Sluiten…?** (weergegeven wanneer **Vraag voor het sluiten** is ingeschakeld) heeft een vakje **Niet nogmaals vragen**: het aanvinken en drukken op **Sluiten** schakelt **Vraag voor het sluiten** uit, en Instellingen schakelt het weer in. Geen andere pop-up heeft zo'n vakje; de Gevaarzone en alles wat bestanden verplaatst of verwijdert vragen elke keer.

## Controleren

- **De code:** alles wat de app uitvoert staat in deze repo (`desktop/` en `web/`).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions van deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub (Windows en Linux); er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende verklaringen:** GitHub ondertekent een overzicht van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 en VirusTotal:** bij elke release worden de SHA-256 hashes van alle bestanden vermeld en een link naar de VirusTotal scan (ongeveer 70 antivirus engines).
- **Geen logserver:** de app heeft geen adres waarnaar logs of rapporten worden gestuurd.

## Removing it

> ⚠️ **Reset the app** en **Uninstalleren** kunnen niet ongedaan gemaakt worden: ze verwijderen je vastgelegde geschiedenis, concepten van onvoltooide bewerkingen en de instellingen, inclusief je Claude API-sleutel. **Bestanden die je hebt opgeslagen blijven behouden** tenzij je de onderstaande optie aanvinkt.

**Vanuit de app:** Instellingen → **Gevaarlijke zone** (donkerrood, ingeklapt totdat je het opent). Druk 3 keer op een knop, dan vraagt de app het nog een keer en laat precies zien wat er gaat en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **Reset the app** leegt de `Settings` map en opent deze opnieuw.
- **Uninstalleren** verwijdert de `Settings` en `bin` mappen, de snelkoppelingen en bij het opstarten van Windows (Linux: bij inloggen), en vertelt je
  waar de .exe zich bevindt (deze wordt ook verwijderd als hij zich in de map van de app bevindt; anders moet je hem zelf verwijderen).
  **Vastgelegde bestanden die je hebt opgeslagen blijven behouden**, tenzij je **Ook mijn opgeslagen bestanden verwijderen (N bestanden, X MB)** aanvinkt (standaard niet aangevinkt). Een map die je zelf hebt gekozen blijft altijd behouden. De map van de app wordt alleen verwijderd als er niets meer in zit.
- Beide zetten eerst de Windows-instelling *Gebruik de Print Screen-toets om schermopnames te openen* terug als de app deze heeft gewijzigd.

**Handmatig:**

**Windows:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenCapture.exe` waar je het ook hebt geplaatst, en vervolgens `C:\Users\<you>\aGolden\aGoldenCapture`
(de `Files` map bevat wat je hebt opgeslagen: bewaar deze als je hem wilt behouden). Als je *Starten met Windows* hebt ingeschakeld, schakel dit dan eerst uit. Als je *De Print Screen-toets overnemen* hebt ingeschakeld, schakel dit dan ook eerst uit. Hulpprogramma's die je met *Downloaden* hebt gekregen, bevinden zich in `%LOCALAPPDATA%\aGolden tools` (andere aGolden apps gebruiken deze ook: verwijder deze alleen als er geen andere apps ze nodig hebben).

**Linux:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenCapture.AppImage`, en vervolgens `~/aGolden/aGoldenCapture`. Als je *Starten bij inloggen* hebt ingeschakeld,
schakel dit dan eerst uit (of verwijder het bestand in `~/.config/autostart`). Een sleutel die in je systeem keyring is opgeslagen, blijft daar staan totdat je hem verwijdert met de keyring-app van je desktop. Hulpprogramma's bevinden zich in `~/.local/share/aGolden tools`.

## Licenties

ffmpeg en gifski maken geen deel uit van de app: je haalt ze zelf op, bij de oorspronkelijke makers, onder hun eigen licenties
(ffmpeg: GPL in BtbN's builds; gifski: AGPL-3.0). Het licentiebestand van een tool wordt naast het betreffende bestand in de app-map bewaard als de
download er een bevat.

## Wat er veranderd is

Bekijk [CHANGELOG.md](CHANGELOG.md).

## Licentie

MIT, zie [LICENSE](LICENSE) (ffmpeg en gifski hebben hun eigen licenties, hierboven). Een hobbyproject, aangeboden zoals het is, zonder garantie.
