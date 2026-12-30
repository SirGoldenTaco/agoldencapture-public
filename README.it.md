<!-- source-sha256: 9c4f0a62793081786f3f9a848f2dee94fd544ee220d5734231cb7138d6b802ca -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCapture" width="100%"></p>

# aGoldenCapture

Screenshot, registrazioni dello schermo e un editor, nello stile di ShareX. Per Windows e Linux. Tutto resta sul tuo
computer: nulla viene caricato.

- **Cattura:** una regione (trascina un'area; su Windows, fai clic su una finestra e la selezione si aggancerà ad essa), una regione impostata (la stessa area ogni volta), la finestra attiva (Windows), lo schermo intero, oppure dagli appunti. Una lente d'ingrandimento mostra il pixel esatto.
- **Registra** lo schermo o un'area come video MP4 (con il suono del computer se lo attivi), mettilo in pausa e riprendilo, oppure **Registra GIF**: la registrazione viene trasformata in una GIF sul tuo computer.
- **Mantieni aGoldenCapture fuori dalle catture** (Impostazioni → Registrazione, disattivato all'inizio): come OBS, la finestra rimane aperta ma non appare mai negli screenshot o nelle registrazioni, nemmeno nelle catture o nelle condivisioni dello schermo di altre app. Questa versione lo disattiva una volta quando si apre per la prima volta, anche se lo avevi attivato.
- **Strumenti:** scegli un colore (copia il suo codice), leggi un codice QR, testo dallo schermo (riconoscimento del testo di Windows, solo Windows).
- **L'editor:** ritaglia, frecce, linee, riquadri, cerchi, penna, evidenziatore, testo, passaggi numerati, sfocatura e pixelizzazione, con livelli, annulla e ripristina. Poi Salva, Salva con nome, Copia, oppure Fissa (lo mantiene sopra tutto).
- **L'editor video / GIF:** taglia una registrazione in parti, rimuovile o riordina, ritaglia, dimensione, velocità, inverti, con o senza suono, poi salva una copia MP4 o GIF (l'originale non viene mai modificato).
- **Cronologia** elenca tutto ciò che è stato catturato su questo computer, con Bozze per le modifiche che hai salvato per finire più tardi. **Cerca le parole nei miei screenshot** (Windows, disattivato): il riconoscimento del testo di Windows legge ogni immagine una volta, su questo computer, in modo che la ricerca nella Cronologia li trovi per ciò che mostrano.
- **Cattura con scorrimento (Windows):** scegli un'area, premi Avvia e l'app fa scorrere la rotella del mouse su di essa da sola e unisce le viste in un'unica immagine alta (non invia mai tasti o clic).
- **Schermo intero:** tutti gli schermi in un'unica immagine, oppure il monitor che scegli (o quello su cui si trova il mouse).
- **Registrazioni:** il tuo microfono (miscelato con il suono del computer) e la tua webcam in una bolla rotonda, entrambi disattivati; sposta e ridimensiona la zona di registrazione.
- **Rendilo bello** (uno sfondo, spazio intorno, angoli arrotondati, un'ombra, una cornice) e **Evidenzia** (un riflettore, una lente d'ingrandimento) nell'editor.
- **Pagina intera (Brave e altri browser Chromium, disattivato):** un'estensione del browser disegna un'intera pagina web e la passa all'app. Impostazioni → Estensione browser (Pagina intera) → **Consenti all'estensione del browser di passare le pagine all'app** inizia disattivato; se attivato, l'app scrive l'estensione in `C:\Users\<you>\aGolden\aGoldenCapture\extension` e ascolta solo su questo computer (`127.0.0.1`, porte 47613–47616 o una libera), prendendo un'immagine solo dall'estensione con la chiave che l'app le ha dato. La carichi tu stesso (brave://extensions → Modalità sviluppatore → Carica non compresso).
- **Backup (facoltativo, disattivato):** copie delle impostazioni di questa app nei luoghi che scegli: una cartella (le cartelle di OneDrive, Google Drive e Dropbox funzionano anche), una chiavetta USB, o WebDAV / Nextcloud (un indirizzo che digiti). Le tue chiavi vanno in una copia solo quando la blocchi con una password (AES-256-GCM).
- **Impostazioni → Log:** l'app mantiene un breve elenco dei propri errori solo su questo computer (`Settings\logs\errors.txt`, al massimo 512 KB); nulla viene inviato. **Esporta i miei log** salva una copia con il tuo nome utente, il nome di questo computer, la tua cartella home, l'email e gli indirizzi internet e le chiavi rimossi, e la mostra prima che tu la salvi.
- **✨ AI (facoltativo, disattivato: Impostazioni → AI/Internet inizia su Off).** Nell'editor: copia il testo in un'immagine, traducilo, spiegalo, nominalo, oppure **Nascondi informazioni personali** (sfoca nomi, email, numeri e volti che trova). Chi risponde è a tua scelta: **Claude** (la tua chiave, `api.anthropic.com`), **OpenRouter** (la tua chiave, `openrouter.ai`; i modelli gratuiti sono eseguiti da provider che potrebbero conservare ciò che invii, e la carta lo dice), **Altro servizio** (qualsiasi indirizzo e chiave compatibile con OpenAI che digiti) o **Su questo PC** (Ollama su `127.0.0.1:11434`: nulla lascia il tuo computer). Ogni carta dice dove va e cosa viene inviato.
- **L'AI resta fuori dalla vista finché non la vuoi.** Impostazioni → **Mostra funzioni AI** inizia disattivato: finché non lo attivi, nulla riguardo all'AI appare da nessuna parte nell'app, ogni impostazione AI è disattivata e nulla viene mai inviato a un'AI.
- **Nulla è attivato all'inizio.** Ogni interruttore nelle Impostazioni inizia disattivato e nessuna scorciatoia è impostata: scegli le tue in
  Impostazioni → Scorciatoie (ad esempio `Ctrl+PrintScreen` per una regione).
- **Dove va uno screenshot:** con ogni interruttore "Dopo uno screenshot" disattivato, la finestra dell'app appare e il nuovo
  screenshot è sotto **Recenti** e in **Cronologia**, contrassegnato come "non salvato", con un pulsante **Salva**. Quello che non salvi viene
  eliminato quando l'app si chiude; attiva **Salva nella cartella delle catture** per conservarli tutti (nella cartella delle catture: C:\Users\<you>\aGolden\aGoldenCapture\Files).

Su Windows 11, se una scorciatoia `PrintScreen` apre lo Strumento di cattura di Windows, Impostazioni offre di cedere il tasto a
aGoldenCapture (disattiva Impostazioni → Accessibilità → Tastiera → "Usa il tasto Stamp per aprire la cattura dello schermo").
**Impostazioni → Scorciatoie → Usa il tasto Stamp per catturare lo schermo** (Windows 11, disattivato all'inizio) lo fa in modo permanente: disattiva la stessa
impostazione di Windows (con `reg.exe`, nelle impostazioni del tuo account) e il semplice tasto Stamp fa ciò che scegli
(una regione di default). Lo stato dell'impostazione viene memorizzato e ripristinato quando disattivi l'interruttore, e tramite Ripristino e
Disinstallazione. Ogni volta che modifica quell'impostazione, viene notificato a Windows che le impostazioni della tastiera sono cambiate (lo stesso messaggio inviato dalla pagina
Impostazioni di Windows, dal programma helper dell'app), in modo che Stamp segua immediatamente; se lo strumento di Windows
apre ancora (o non torna), effettua il logout da Windows e rientra una volta. Mentre aGoldenCapture non è in esecuzione, Stamp
non fa nulla. **Apri l'impostazione di Windows** sotto di essa apre quella pagina delle Impostazioni di Windows, per modificarla o verificarla da soli.
**Impostazioni → Scorciatoie → Ripristina le combinazioni di tasti** è per quando un tasto di cattura non fa più nulla: arresta una cattura
rimasta bloccata (mai una registrazione in corso) e riprende i tasti, senza chiudere l'app. L'app fa
anche questo da sola: quando un tasto di cattura viene premuto e una cattura è rimasta bloccata per 20 secondi (nessun selettore a schermo, nessuna
registrazione), quella bloccata viene scartata e la nuova cattura inizia; un tasto che non è riuscito a prendere viene
richiesto di nuovo ogni 15 secondi. Un selettore aperto o una registrazione non vengono mai interrotti da questo. Non viene salvato o inviato nulla da nessuno dei due.
Su Linux, alcuni desktop (la maggior parte di quelli Wayland) non permettono alle app di avere scorciatoie o di catturare lo schermo senza chiedere: usa i
pulsanti nell'app, o l'icona nella tray.

## Lingue

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello di AI locale e poi
verificate: alcune righe potrebbero restare in inglese o suonare un po' rigide. Le correzioni sono benvenute (apri un issue).

L'app si apre nella lingua del tuo dispositivo, se disponibile, altrimenti in inglese. **Impostazioni → Language** la modifica in qualsiasi momento: un menu che puoi comprimere, con una casella di ricerca, in cui ogni lingua è scritta nel proprio nome. Tutto il testo è all'interno dell'app (`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cervello umano, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Cattura"></a><br><b>Cattura</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Impostazioni (tutto disattivato, nessuna scorciatoia, percorsi inventati)"></a><br><b>Impostazioni (tutto disattivato, nessuna scorciatoia, percorsi inventati)</b></td></tr>
</table>

<sub>Le screenshot mostrano l'interfaccia dell'app creata da questo codice, scattata in modalità anteprima. I percorsi e i file visualizzati sono inventati (`C:\Users\You\…`).</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** passa in rassegna ogni impostazione, uno schermo alla volta. Nulla viene modificato a meno che tu non lo modifichi; **Salta la configurazione iniziale** lascia tutto com'è, e Impostazioni → Configurazione iniziale → **Esegui di nuovo la configurazione iniziale** la mostra di nuovo. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che X e Chiedi prima di uscire chiedano prima.

## Strumenti

Gli screenshot non richiedono altro. **Registra GIF** e l'**editor video / GIF** utilizzano due strumenti gratuiti, elencati in
**Impostazioni → Strumenti** con l'indicazione se sono stati trovati e a cosa servono:

- **ffmpeg** (necessario per questi due). Su Windows, **Ottienilo** scarica la build di ffmpeg di BtbN
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)). Su Linux, installalo con `sudo apt install ffmpeg`.
- **gifski** (facoltativo, per le GIF dall'aspetto migliore; senza di esso le crea ffmpeg). **Ottienilo** (Windows e Linux) lo scarica
  da [gifski's GitHub releases](https://github.com/ImageOptim/gifski).

Ottienilo funziona solo quando lo premi e solo dopo aver specificato quale file, di quali dimensioni e da dove. Il file viene prima
verificato rispetto al SHA-256 fornito da GitHub, quindi posizionato nella cartella condivisa degli strumenti aGolden (nulla viene installato nel sistema).
I download vengono salvati in una cartella .downloads all'interno della cartella condivisa degli strumenti aGolden, svuotata dopo ogni download. Ogni strumento ha anche un pulsante **Il suo sito web**.

Gli strumenti ottenuti con **Ottienilo** vengono mantenuti in un'unica cartella, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Le altre app aGolden utilizzano la stessa cartella, quindi uno strumento ottenuto in una di esse viene trovato dalle altre: ottienilo una volta sola. Questa cartella viene cercata per prima, seguita dal file scelto, dalle cartelle di installazione abituali e da PATH.

Hai già uno strumento in un'altra posizione? L'app lo trova anche nelle sue cartelle di installazione abituali (prima la versione più recente), nelle cartelle di winget, Chocolatey e Scoop e nel tuo PATH. Oppure premi **Scegli un file…** per indicare la tua copia (memorizzata solo su questo dispositivo; **Dimentica la mia scelta** annulla la scelta). Non cerca mai nelle cartelle proprie di altre app. Se uno strumento manca, Registra GIF e l'editor indicano quale, invece di fallire.

## Non eseguirlo come amministratore

aGoldenCapture non richiede diritti di amministratore e [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) non offre più di aprirlo come amministratore. Se lo apri
tu in questo modo (tasto destro → Esegui come amministratore), **la registrazione di un video o di un GIF non funziona**: Windows rifiuta
di consegnare lo schermo al registratore di un programma che viene eseguito come amministratore (un limite del motore su cui l'app è costruita;
gli screenshot non sono interessati). L'app lo indica quando accade: chiudilo, aprilo nel modo normale e registra di nuovo.
Quando le catture sono ordinate per programma, un programma che viene eseguito come amministratore è indicato dal suo nome file.

## Install

Scarica il file più recente da [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases):

- **Windows:** `aGoldenCapture.exe` (niente da installare).
- **Linux:** `aGoldenCapture.AppImage`: consenti l'esecuzione come programma (`chmod +x`), quindi avvialo.

L'app verifica gli aggiornamenti solo su richiesta (Impostazioni → Check for updates) oppure ogni volta che viene aperta, se si attiva tale opzione. Una nuova versione trovata viene installata solo quando si preme Aggiorna, a meno che non si attivi **Install right away when I press Check for updates** (Impostazioni → Updates, disattivato di default).

Il file .exe e l'AppImage vengono eseguiti da qualsiasi cartella in cui li si colloca e possono essere spostati in qualsiasi momento: ciò che l'app conserva si trova nella sua cartella dedicata (vedi [Where it keeps things](#where-it-keeps-things)), mai accanto ad essa.

## Cosa invia su internet

Da solo: nulla. Non viene caricato nulla da internet all'apertura (il controllo ortografico è disattivato). I tuoi screenshot e
registrazioni non lasciano mai il tuo computer. **Testo dallo schermo** utilizza il riconoscimento del testo di Windows e **Leggi un codice QR**
utilizza un lettore QR all'interno dell'app: entrambi funzionano solo sul tuo computer e non vanno mai online (un codice QR contenente un link
viene aperto solo se fai clic sulla sua notifica).

- **✨ AI** (solo se ne selezioni una, aggiungi la sua chiave e la usi nell'editor): l'immagine nell'editor (ridimensionata) e ciò che hai richiesto vengono inviati all'AI che hai scelto: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), l'indirizzo che hai digitato (Altro servizio) o da nessuna parte fuori da questo computer (Su questo PC, `127.0.0.1:11434`). **Test** e **Aggiorna** richiedono a quel servizio la sua lista di modelli.
- **Backup su WebDAV / Nextcloud (solo se aggiungi quel luogo):** la copia delle impostazioni viene inviata all'indirizzo che hai digitato, con il nome utente e la password dell'app che hai fornito.
- **Pagina completa:** non è internet: con l'interruttore attivo, l'app ascolta su `127.0.0.1` per l'estensione nel tuo browser, solo su questo computer.
- **Ottienilo** (solo quando lo premi e dici sì): chiede alla pagina delle release GitHub di quell'attrezzo (api.github.com) la versione più recente,
  quindi scarica quel singolo file.
- **Verifica aggiornamenti:** chiede alla pagina Releases di questo repository la versione più recente.
- **Il suo sito web:** apre il sito web dell'attrezzo nel tuo browser, solo quando ci fai clic.
- **La scheda e la barra aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app pubbliche aGolden, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra aGoldenHub in basso nell'app** (disattivata all'inizio) aggiunge una barra che le attraversa. Entrambe sono
  semplici link: nulla viene caricato o inviato finché non ne fai clic su uno.

## Dove conserva i dati

- **Windows:** tutto ciò che l'app conserva si trova in una singola cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenCapture`:
  `Settings` (le sue impostazioni, l'elenco della cronologia, le bozze di modifiche non completate, le tue chiavi AI se ne aggiungi, l'elenco degli errori in `logs`, le copie di backup conservate su questo computer), `extension` (solo con l'interruttore della pagina Full attivato), `Files` (le tue catture, a meno che tu non selezioni un'altra cartella in Impostazioni → File) e, se l'app ha bisogno di un programma di supporto, `bin` (verificato tramite SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenCapture`.
- **Il .exe (o AppImage) può trovarsi in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende dalla sua posizione. Non si
  sposta mai da solo.
- **Se provieni da una versione precedente:** le sue impostazioni vengono spostate qui una sola volta da `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella file utilizzata da una versione precedente che contiene ancora
  file continua a essere utilizzata (nulla si sposta da solo). **Impostazioni → File** mostra quindi quella cartella come *(impostazione predefinita precedente, ancora
  in uso)* con un pulsante **Sposta nella cartella aGolden**: chiede se spostare le catture che l'app ha salvato lì
  (**Spostale** / **Lasciale dove sono**; qualsiasi altra cosa in quella cartella resta), e le nuove catture andranno quindi in `Files`.
- **Le chiavi (le tue chiavi AI) sono conservate cifrate:** su Windows con la protezione nativa di Windows per il tuo account (DPAPI), su Linux nel
  keyring di sistema (senza keyring: solo mentre l'app è in esecuzione, quindi dovrai reinserirle la prossima volta).
  Una chiave conservata in testo semplice da una versione precedente viene cifrata la prima volta che viene letta.

**Impostazioni → File → Modifica…** seleziona un'altra cartella; **Usa la predefinita** torna indietro. Quando la modifichi, l'app chiede se spostare ciò che è già stato salvato: solo le catture che ha salvato lì (quelle nella sua Cronologia) vengono spostate; qualsiasi altra cosa in quella cartella resta, e se non c'è nulla di suo, non viene chiesto nulla. Impostazioni → **Cartella di questa app** → **Apri** mostra dove si trova l'app stessa.

## Cosa scrive sul tuo computer

Mentre l'app è in esecuzione, cerca circa due volte al secondo due piccoli file di nota nella sua cartella `Impostazioni`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, oppure da una seconda copia di questa app quando scegli **Force close** (la copia aperta viene quindi chiusa nel modo normale) e `raise.txt`, lasciato da aGoldenHub quando fai clic sull'app lì mentre è già aperta (viene portata in primo piano). L'app elimina la nota e non ne legge il contenuto; elimina anche una nota residua all'avvio. Nessun dato viene inviato online.

Le tue catture in C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux: ~/aGolden/aGoldenCapture/Files; oppure la cartella che scegli; screenshot solo quando **Keep it in the captures
folder** è attivo); nella sua cartella `Impostazioni`: le sue impostazioni, l'elenco della cronologia, le bozze di modifiche non completate, le tue chiavi AI (solo se ne aggiungi), il suo elenco degli errori (`logs\errors.txt`) e la posizione degli strumenti che hai scelto con Scegli un file…; mentre viene creata una GIF o una modifica, una cartella temporanea propria, eliminata al termine; i download degli strumenti in una cartella .downloads all'interno della cartella condivisa degli strumenti aGolden (svuotata dopo ogni download).

**Modifiche a Windows (Windows 11, solo con Impostazioni → Scorciatoie → Usa il tasto Stamp per catturare lo schermo attivo):** un valore nelle impostazioni del tuo account, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, impostato a 0 con `reg.exe` di Windows. Il valore precedente viene conservato e ripristinato quando disattivi l'interruttore, e tramite Reset e Uninstall. Se elimini l'app manualmente mentre l'interruttore è attivo, disattivalo prima o reimposta tu stesso quel valore (Impostazioni di Windows → Accessibilità → Tastiera → *Usa il tasto Stamp per aprire la cattura dello schermo*).

**Programmi avviati (nuovi):** `reg.exe` (solo per quell'interruttore: legge, imposta o rimuove quel singolo valore). Il suo helper comunica anche a Windows che l'impostazione è cambiata, in modo che il tasto Stamp reagisca immediatamente.

## Finestre pop-up e finestre di comando

Ogni domanda e messaggio è un pop-up dell'app, con il suo aspetto. Una finestra di comando appare solo in due casi, e un pop-up in-app lo comunica prima, specificando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Aggiornamento forzato** o **Installa subito quando premo Cerca aggiornamenti**: il prompt dei comandi di Windows attende la chiusura dell'app, sostituisce la vecchia .exe con la nuova versione, riapre l'app e si chiude da solo) e per **Reimposta l'app** / **Disinstalla** nella Zona pericolosa (completa l'operazione una volta chiusa l'app).

**Forza chiusura** (proposta quando si apre una seconda copia mentre una è già aperta): se la copia aperta viene eseguita come amministratore e Windows rifiuta di chiuderla, un pop-up lo comunica e chiede prima. Solo dopo **Sì** l'app avvia Windows PowerShell una volta, senza finestra, per richiedere a Windows i diritti di amministratore (Windows mostra la sua domanda) e chiudere quella copia; non viene eseguito nient'altro. **No** lascia tutto com'è.

La domanda **Uscire…?** (visualizzata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: spuntandola e premendo **Esci** disattiva **Chiedi prima di uscire**, e Impostazioni la riattiva. Nessun altro pop-up ha una casella del genere; la Zona pericolosa e qualsiasi operazione che sposta o elimina file chiede ogni volta.

## Verificarlo da soli

- **Il codice:** tutto ciò che l'app esegue si trova in questo repository (`desktop/` e `web/`).
- **Compilato da GitHub:** ogni rilascio viene creato da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub (Windows e Linux); nulla viene caricato manualmente. Ogni rilascio indica il commit e fornisce un link alla build esatta.
- **Attestazioni firmate:** GitHub firma un record che indica quale build ha generato ciascun file. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 and VirusTotal:** ogni rilascio elenca l'SHA-256 di ciascun file e collega la sua scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha un indirizzo a cui inviare log o report.

## Rimuoverlo

> ⚠️ **Reset the app** e **Uninstall** non si possono annullare: eliminano la cronologia delle catture, le bozze delle modifiche non finite e le sue impostazioni, compresa la tua chiave API di Claude. **I file che hai salvato restano**, a meno che tu non spunti la casella qui sotto.

**Dall'app:** Impostazioni → **Danger zone** (rosso scuro, ripiegato finché non lo apri). Premi un pulsante 3 volte, poi l'app
chiede ancora una volta e mostra esattamente cosa viene eliminato e cosa resta; non succede nulla finché non dici Sì.

- **Reset the app** svuota la sua cartella `Settings` e la riapre.
- **Uninstall** rimuove le sue cartelle `Settings` e `bin`, i suoi collegamenti e l'avvio con Windows (Linux: all'accesso), poi ti dice
  dove si trova il .exe (viene eliminato anche questo solo se si trova all'interno della cartella dell'app; altrimenti eliminalo tu).
  **Le catture che hai salvato restano**, a meno che non spunti **Also delete my saved files (N files, X MB)** (non spuntato all'inizio). Una cartella che
  hai scelto tu resta sempre. La cartella dell'app viene eliminata solo se non resta nulla al suo interno.
- Entrambi ripristinano prima l'impostazione di Windows *Use the Print screen key to open screen capture* se l'app l'ha modificata.

**Manualmente:**

**Windows:** Chiudilo (anche dalla tray) ed elimina `aGoldenCapture.exe` ovunque lo hai messo, poi `C:\Users\<you>\aGolden\aGoldenCapture`
(la sua cartella `Files` contiene ciò che hai salvato: tienila se la vuoi). Se hai attivato *Start with Windows*, disattivalo prima. Se hai attivato *Usa il tasto Stamp per catturare lo schermo*, disattivalo prima anche. Gli strumenti che hai ottenuto con *Ottienilo* sono in `%LOCALAPPDATA%\aGolden tools` (altri app aGolden li usano anche loro: eliminale solo se nessuno ne ha bisogno).

**Linux:** Chiudilo (anche dalla tray) ed elimina `aGoldenCapture.AppImage`, poi `~/aGolden/aGoldenCapture`. Se hai attivato *Start when I sign in*,
disattivalo prima (o elimina il suo file in `~/.config/autostart`). Una chiave conservata nel tuo keyring di sistema resta lì finché non la rimuovi
con l'app del keyring del tuo desktop. Gli strumenti sono in `~/.local/share/aGolden tools`.

## Licenze

ffmpeg e gifski non fanno parte dell'app: li ottieni tu stesso, dai rispettivi sviluppatori, sotto le rispettive licenze
(ffmpeg: GPL nelle build di BtbN; gifski: AGPL-3.0). Il file di licenza di uno strumento viene conservato accanto ad esso nella cartella dell'app quando il
suo download ne include uno.

## Cosa è cambiato

Vedi [CHANGELOG.md](CHANGELOG.md). Nell'app: **Impostazioni → Suggerisci un'idea o segnala un bug** (apre questa pagina; l'app non invia nulla).

## Licenza

MIT, vedi [LICENSE](LICENSE) (ffmpeg e gifski hanno licenze proprie, sopra). Un progetto hobbistico, fornito così com'è, senza garanzie.
