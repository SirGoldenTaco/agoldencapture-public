<!-- source-sha256: 4652ab602d19bf42b8f23ee36101dcc3a56f16f9e0b5f3689e1a5c722e642231 -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

# aGoldenCapture

Screenshot, registrazioni dello schermo e un editor, nello stile di ShareX. Per Windows e Linux. Tutto rimane sul tuo
computer: nulla viene caricato.

- **Cattura:** una regione (trascina un'area; su Windows, clicca una finestra e la selezione si adatta), una regione predefinita (la stessa area ogni volta), la finestra attiva (Windows), lo schermo intero o dagli appunti. Una lente d'ingrandimento mostra il pixel esatto.
- **Registra** lo schermo o un'area come video MP4 (con l'audio del computer se lo attivi), mettilo in pausa e riprendilo, oppure **Registra GIF**: la registrazione viene trasformata in una GIF sul tuo computer.
- **Mantieni aGoldenCapture fuori dalle catture** (Impostazioni → Registrazione, disattivato all'inizio): come OBS, la finestra rimane aperta ma non compare mai negli screenshot o nelle registrazioni, nemmeno nelle catture o nelle condivisioni schermo di altre app. Questa versione lo disattiva una volta all'apertura, anche se lo avevi attivato.
- **Strumenti:** scegli un colore (copia il suo codice), leggi un codice QR, testo dallo schermo (il riconoscimento del testo integrato in Windows, solo Windows).
- **L'editor:** ritaglia, frecce, linee, riquadri, cerchi, penna, evidenziatore, testo, passaggi numerati, sfoca e pixelizza, con livelli, annulla e ripeti. Quindi Salva, Salva come, Copia o Fissa (lo mantiene in primo piano).
- **L'editor video / GIF:** taglia una registrazione in parti, rimuovi o riordinali, ritaglia, ridimensiona, velocità, inverti, con o senza audio, quindi salva una copia MP4 o GIF (l'originale non viene mai modificato).
- **Cronologia** elenca tutto ciò che è stato catturato su questo computer, con Bozze per le modifiche che hai salvato per completarle in seguito.
- **✨ Claude** (opzionale, disattivato: Impostazioni → Claude, con la tua chiave API Claude): nell'editor, copia il testo in un'immagine, traducilo, spiegalo, dagli un nome o **Nascondi informazioni personali** (sfuma nomi, email, numeri e volti che trova). Paghi Anthropic per questo, per ogni richiesta.
- **L'AI rimane invisibile finché non la vuoi.** Impostazioni → **Mostra funzionalità AI** inizia disattivato: finché non lo attivi, nulla relativo all'AI appare da nessuna parte nell'app, ogni impostazione AI è disattivata e nulla viene mai inviato a un'AI.
- **Niente è attivato all'inizio.** Ogni interruttore nelle Impostazioni è disattivato e nessuna scorciatoia da tastiera è impostata: scegli le tue in Impostazioni → Scorciatoie da tastiera (ad esempio `Ctrl+PrintScreen` per una regione).
- **Dove va uno screenshot:** con ogni interruttore "Dopo uno screenshot" disattivato, si apre la finestra dell'app e il nuovo screenshot è sotto **Recenti** e in **Cronologia**, contrassegnato come "non salvato", con un pulsante **Salva**. Uno che non salvi viene eliminato quando chiudi l'app; attiva **Conservalo nella cartella delle catture** per conservarlo (nella cartella delle catture: C:\Users\<you>\aGolden\aGoldenCapture\Files).

On Windows 11, se la scorciatoia `PrintScreen` apre lo strumento di cattura di Windows, le Impostazioni offrono la possibilità di affidare la scorciatoia a
aGoldenCapture (disattivando Impostazioni → Accessibilità → Tastiera → "Usa il tasto Stamp per aprire la cattura schermo").
**Impostazioni → Scorciatoie → Acquisisci il controllo del tasto Stamp** (Windows 11, disattivato inizialmente) lo fa in modo definitivo: disattiva la stessa
impostazione di Windows (con `reg.exe`, nelle impostazioni del tuo account) e il semplice tasto Stamp fa quello che scegli
(una regione per impostazione predefinita). Lo stato originale dell'impostazione viene mantenuto e ripristinato quando disattivi l'interruttore, e con Ripristina e
Disinstalla. Ogni volta che modifica questa impostazione, Windows viene informato che le impostazioni della tastiera sono cambiate (lo stesso messaggio che invia la sua
pagina Impostazioni, dal programma di supporto dell'app), quindi Stamp funziona immediatamente; se lo strumento di Windows si apre ancora (o non torna), esci da Windows e riaccedi. Quando aGoldenCapture non è in esecuzione, Stamp
non fa nulla. **Apri l'impostazione di Windows** sotto di essa apre quella pagina delle Impostazioni di Windows, per modificarla o controllarla tu stesso.
**Impostazioni → Scorciatoie → Ripristina le scorciatoie di cattura** serve quando una scorciatoia di cattura smette di funzionare: interrompe una cattura bloccata (mai una registrazione in corso) e riacquisisce le scorciatoie, senza chiudere l'app. L'app lo fa anche da sola: quando una scorciatoia di cattura viene premuta e una cattura è bloccata per 20 secondi (nessun selettore sullo schermo, nessuna registrazione), quella bloccata viene abbandonata e la nuova cattura inizia; una scorciatoia che non è riuscita ad acquisire viene
richiesta di nuovo ogni 15 secondi. Un selettore aperto o una registrazione non vengono mai interrotti da questo. Nessun dato viene salvato o inviato da nessuna delle due parti.
Su Linux, alcuni desktop (la maggior parte di quelli Wayland) non permettono alle app di avere scorciatoie o di catturare lo schermo senza chiedere: usa i
pulsanti nell'app, o l'icona nella barra di sistema.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello AI locale e poi verificate: alcune righe potrebbero rimanere in inglese o risultare un po' rigide. Sono benvenuti suggerimenti (apri un issue).

L'app si apre nella lingua del tuo dispositivo se disponibile, altrimenti in inglese. **Impostazioni → Lingua** la modifica in qualsiasi momento: un menu che puoi comprimere, con una casella di ricerca, ogni lingua scritta nel suo nome. Ogni testo è all'interno dell'app stessa (`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cervello umano, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Capture"></a><br><b>Capture</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Settings (everything off, no hotkeys, made-up paths)"></a><br><b>Settings (everything off, no hotkeys, made-up paths)</b></td></tr>
</table>

<sub>Gli screenshot sono l'interfaccia dell'app realizzata con questo codice, acquisiti in modalità di anteprima. I percorsi e i file mostrati sono inventati (`C:\Users\You\…`).</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** ti guida attraverso ogni impostazione, una schermata alla volta. Nulla cambia a meno che tu non lo modifichi; **Salta la configurazione iniziale** lascia tutto com'è e Impostazioni → Configurazione iniziale → **Esegui nuovamente la configurazione iniziale** la mostra di nuovo. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che la X e Uscita chiedano conferma.

## Gli strumenti

Screenshots non hanno bisogno di altro. **Record GIF** e l'**editor video / GIF** usano due strumenti gratuiti, elencati in
**Settings → Tools** con l'indicazione se sono stati trovati e a cosa servono:

- **ffmpeg** (necessario per i due). Su Windows, **Scaricalo** scarica la build di ffmpeg di BtbN
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)). Su Linux, installalo con `sudo apt install ffmpeg`.
- **gifski** (opzionale, crea le GIF più belle; senza di esso ffmpeg le crea in modo inferiore). **Scaricalo** (Windows e Linux) lo scarica da [gifski's GitHub releases](https://github.com/ImageOptim/gifski).

"Scaricalo" funziona solo quando lo premi, e solo dopo aver specificato il file, le dimensioni e la sorgente. Il file viene prima verificato
con l'SHA-256 fornito da GitHub, quindi viene inserito nella cartella degli strumenti aGolden condivisa (non viene installato nel sistema).
I download vengono inseriti in una cartella .downloads all'interno della cartella degli strumenti aGolden condivisa, che viene svuotata dopo ogni download. Ogni strumento ha anche un pulsante **Il suo sito web**.

Gli strumenti che scarichi con **Scaricalo** vengono conservati in una cartella, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Altre app aGolden usano la stessa cartella, quindi uno strumento scaricato in una di esse viene trovato anche dalle altre: scaricalo una sola volta. Viene cercato prima in questa cartella, poi nel file scelto, nelle cartelle di installazione standard e in PATH.

Hai già lo strumento da qualche altra parte? L'app lo trova anche nelle sue normali cartelle di installazione (versione più recente per prima), nelle cartelle di winget, Chocolatey e Scoop, e in PATH. Oppure premi **Scegli un file…** per indicare la tua copia (ricordata solo su questo dispositivo; **Dimentica la mia scelta** annulla). Non cerca mai nelle cartelle di altre app. Se uno strumento manca, Record GIF e l'editor indicano quale, invece di fallire.

## Non eseguirlo come amministratore

aGoldenCapture non necessita di diritti di amministratore e [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) non offre più l'opzione di avviarlo come amministratore. Se lo apri
tu stesso in questo modo (clic destro → Esegui come amministratore), **la registrazione di un video o di una GIF non funzionerà**: Windows si rifiuta
di fornire lo schermo al registratore di un programma eseguito come amministratore (un limite del motore su cui è basata l'app;
gli screenshot non sono interessati). L'app lo comunica quando accade: chiudila, aprila normalmente e registra di nuovo.
Quando le acquisizioni sono ordinate per programma, un programma che viene eseguito come amministratore viene indicato con il suo nome file.

## Install

Scarica l'ultimo file da [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases):

- **Windows:** `aGoldenCapture.exe` (non richiede installazione).
- **Linux:** `aGoldenCapture.AppImage`: consenti l'esecuzione come programma (`chmod +x`), quindi avvialo.

L'app controlla gli aggiornamenti solo quando richiesto (Impostazioni → Controlla aggiornamenti), oppure ogni volta che si apre se abiliti questa opzione. Una nuova versione trovata viene installata solo quando premi Aggiorna, a meno che tu non attivi **Installa subito quando premo Controlla aggiornamenti** (Impostazioni → Aggiornamenti, disattivata per impostazione predefinita).

Il file .exe e l'AppImage possono essere eseguiti da qualsiasi cartella in cui li metti e puoi spostarli in qualsiasi momento: i dati dell'app vengono salvati nella sua cartella (vedi [Where it keeps things](#where-it-keeps-things)), mai accanto ad esso.

## Cosa invia su internet

Di per sé: niente. Non viene caricato nulla da internet all'apertura (il correttore ortografico è disattivato). I tuoi screenshot e
registrazioni non lasciano mai il tuo computer. **Testo dallo schermo** utilizza il riconoscimento del testo integrato in Windows e **Leggi un codice QR**
utilizza un lettore QR all'interno dell'app: entrambi funzionano solo sul tuo computer e non vanno mai online (un codice QR contenente un link si apre solo se clicchi sulla sua notifica).

- **✨ Claude** (solo se lo attivi, aggiungi la tua chiave e lo usi nell'editor): l'immagine nell'editor (ridimensionata) e ciò che hai richiesto vengono inviati all'API di Anthropic con la tua chiave.
- **Scaricalo** (solo quando lo premi e confermi): richiede alla pagina dei rilasci GitHub dello strumento (api.github.com) l'ultima
  versione, quindi scarica quel file.
- **Controlla aggiornamenti:** richiede alla pagina dei rilasci di questo repository l'ultima versione.
- **Il suo sito web:** apre il sito web dello strumento nel tuo browser, solo quando ci clicchi sopra.
- **La scheda e la barra aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app aGolden pubbliche, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra aGoldenHub nella parte inferiore dell'app** (disattivata inizialmente) aggiunge una barra che scorre tra queste. Entrambi sono
  semplici link: nulla viene caricato o inviato finché non ne clicchi uno.

## Dove salva i dati

- **Windows:** tutto ciò che l'app salva si trova in una cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenCapture`:
  `Settings` (le sue impostazioni, la cronologia, le bozze delle modifiche non completate, la tua chiave API di Claude se ne aggiungi una), `Files` (le tue catture, a meno che tu non scelga un'altra cartella in Impostazioni → Files) e, se l'app necessita di un programma di supporto, `bin` (verificata con il suo
  SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenCapture`.
- **L' .exe (o AppImage) può essere posizionato in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende da dove si trova. Non si sposta
  mai da solo.
- **Provenendo da una versione precedente:** le sue impostazioni vengono spostate qui una volta da `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella Files utilizzata da una versione precedente che contiene ancora
  file continua a essere utilizzata (nulla si sposta da solo). **Impostazioni → Files** mostra quindi quella cartella come *(impostazione predefinita precedente, ancora
  in uso)* con un pulsante **Sposta nella cartella aGolden**: chiede se spostare le catture che l'app ha salvato lì
  (**Spostale** / **Lasciale dove sono**; tutto il resto in quella cartella rimane), e le nuove catture vengono quindi salvate in `Files`.
- **Le chiavi (la tua chiave API di Claude) sono conservate in forma crittografata:** su Windows con la protezione integrata di Windows per il tuo account (DPAPI), su Linux nel
  portachiavi di sistema (senza portachiavi: solo durante l'esecuzione dell'app, quindi dovrai reinserirla la prossima volta).
  Una chiave conservata in chiaro in una versione precedente viene crittografata la prima volta che viene letta.

**Impostazioni → Files → Cambia…** seleziona un'altra cartella; **Usa l'impostazione predefinita** torna indietro. Quando la modifichi, l'app chiede se spostare ciò che è già salvato: solo le catture che ha salvato lì (quelle nella sua Cronologia) vengono spostate; tutto il resto in quella cartella rimane, e se non c'è nulla di suo, non viene chiesto nulla. Impostazioni → **Cartella dell'app** → **Apri** mostra dove si trova l'app stessa.

## Cosa scrive sul tuo computer

Mentre l'app è in esecuzione, cerca circa due volte al secondo due piccoli file di notifica nella sua cartella `Settings`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, oppure da una seconda copia di questa app quando scegli **Chiudi forzatamente** (la copia aperta si chiude quindi normalmente), e `raise.txt`, lasciato da aGoldenHub quando fai clic sull'app lì mentre è già aperta (la porta in primo piano). L'app elimina la nota e non legge nulla da essa; elimina anche un residuo all'avvio. Niente viene inviato online.

I tuoi screenshot in C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux: ~/aGolden/aGoldenCapture/Files; oppure la cartella che scegli; screenshot solo quando **Mantieni nella cartella degli screenshot** è attivo); nella sua cartella `Settings`: le sue impostazioni, la cronologia, le bozze di modifiche incomplete, la tua
chiave API di Claude (solo se ne aggiungi una) e dove sono gli strumenti che hai scelto con Scegli un file…; mentre è in corso la creazione di una GIF o di una modifica, una
cartella temporanea di sua proprietà, eliminata al termine; download di strumenti in una cartella .downloads all'interno della cartella degli strumenti aGolden condivisi (svuotata dopo ogni download).

**Modifiche a Windows (Windows 11, solo con Impostazioni → Scorciatoie → Prendi il controllo del tasto Stamp):** un valore nelle impostazioni del tuo account, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, impostato su 0 con il `reg.exe` di Windows. Il valore precedente viene conservato e ripristinato quando disattivi l'interruttore, e con Ripristina e Disinstalla. Se elimini l'app manualmente mentre l'interruttore è attivo, disattivalo prima o ripristina quel valore tu stesso (Impostazioni di Windows → Accessibilità → Tastiera → *Usa il tasto Stamp per aprire lo strumento di cattura schermo*).

**Programmi che avvia (nuovi):** `reg.exe` (solo per quell'interruttore: legge, imposta o rimuove quel valore). Il suo helper informa anche Windows che l'impostazione è cambiata, quindi Stamp segue immediatamente.

## Pop-up e finestre di comando

Ogni domanda e messaggio è una pop-up propria dell'app, con il suo aspetto personalizzato. Una finestra di comando appare solo in due casi, e una pop-up interna lo comunica prima, spiegando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Forza aggiornamento**, o **Installa subito quando premo Controlla aggiornamenti**: il prompt dei comandi di Windows attende che l'app si chiuda, sostituisce il vecchio file .exe con la nuova versione, riapre l'app e si chiude da solo), e per **Ripristina l'app** / **Disinstalla** nella Zona Pericolosa (completa l'operazione una volta che l'app è stata chiusa).

**Chiudi forzatamente** (proposto quando si apre una seconda copia mentre una è già aperta): se la copia aperta è in esecuzione come amministratore e Windows rifiuta di chiuderla, una pop-up lo comunica e chiede conferma. Solo dopo aver premuto **Sì** l'app avvia Windows PowerShell una sola volta, senza finestra, per chiedere a Windows i diritti di amministratore (Windows mostra la sua domanda) e chiudere quella copia; non viene eseguito altro. **No** lascia tutto invariato.

La domanda **Vuoi uscire…?** (visualizzata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: selezionandola e premendo **Esci** disattiva **Chiedi prima di uscire**, e le Impostazioni lo riattivano. Nessun'altra pop-up ha una casella del genere; la Zona Pericolosa e qualsiasi operazione che sposti o elimini file chiedono conferma ogni volta.

## Verifica manuale

- **Il codice:** tutto il codice che esegue l'app è in questo repository (`desktop/` e `web/`).
- **Creato da GitHub:** ogni release è creata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub (Windows e Linux); nulla viene caricato manualmente. Ogni release indica il commit e fornisce un collegamento al build esatto.
- **Attestazioni firmate:** GitHub firma un record di quale build ha creato ogni file. Con il [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 e VirusTotal:** ogni release elenca l'hash SHA-256 di ogni file e fornisce un link alla scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha indirizzi a cui inviare log o report.

## Rimuoverlo

> ⚠️ **Ripristina l'app** e **Disinstalla** non possono essere annullate: cancellano la cronologia delle acquisizioni, le bozze delle modifiche non completate e le sue impostazioni, inclusa la tua chiave API di Claude. **I file che hai salvato rimangono** a meno che tu non spunti la casella qui sotto.

**Dall'app:** Impostazioni → **Zona pericolosa** (rosso scuro, ripiegata finché non la apri). Premi un pulsante 3 volte, quindi l'app
ti chiede una volta di più e mostra esattamente cosa va e cosa rimane; nulla accade a meno che tu non dica Sì.

- **Ripristina l'app** svuota la sua cartella `Settings` e la riapre.
- **Disinstalla** rimuove le sue cartelle `Settings` e `bin`, le sue scorciatoie e l'avvio con Windows (Linux: all'accesso), quindi ti
  indica dove si trova il file .exe (viene eliminato solo se si trova all'interno della cartella dell'app; altrimenti, eliminalo tu stesso).
  **Le acquisizioni che hai salvato rimangono**, a meno che tu non spunti **Elimina anche i miei file salvati (N file, X MB)** (deselezionata inizialmente). Una cartella che
  hai scelto tu rimane sempre. La cartella dell'app va solo se non è rimasto nulla al suo interno.
- Entrambi ripristinano l'impostazione di Windows *Usa il tasto Stamp per aprire l'acquisizione schermo* se l'app l'aveva modificata.

**Manualmente:**

**Windows:** Chiudilo (anche dalla barra delle applicazioni) ed elimina `aGoldenCapture.exe` ovunque tu l'abbia messo, quindi `C:\Users\<you>\aGolden\aGoldenCapture`
(la sua cartella `Files` contiene ciò che hai salvato: conservala se la vuoi). Se hai attivato *Avvia con Windows*, disattivala prima. Se hai attivato *Acquisisci con il tasto Stamp*, disattivalo prima. Gli strumenti che hai ottenuto con *Ottienilo* si trovano in `%LOCALAPPDATA%\aGolden tools` (anche altre app aGolden li usano: eliminali solo se nessuno ne ha bisogno).

**Linux:** Chiudilo (anche dalla barra delle applicazioni) ed elimina `aGoldenCapture.AppImage`, quindi `~/aGolden/aGoldenCapture`. Se hai attivato *Avvia all'accesso*,
disattivalo prima (o elimina il suo file in `~/.config/autostart`). Una chiave conservata nel tuo portachiavi di sistema rimane lì finché non la rimuovi
con l'app portachiavi del tuo desktop. Gli strumenti si trovano in `~/.local/share/aGolden tools`.

## Licenze

ffmpeg e gifski non fanno parte dell'app: dovrai scaricarli autonomamente dai rispettivi creatori, sotto le loro rispettive licenze
(ffmpeg: GPL nelle build di BtbN; gifski: AGPL-3.0). Il file di licenza di uno strumento viene conservato accanto ad esso nella cartella dell'app quando il download ne include uno.

## Cosa è cambiato

Consulta [CHANGELOG.md](CHANGELOG.md).

## Licenza

MIT, vedi [LICENSE](LICENSE) (ffmpeg e gifski hanno le proprie, sopra). Un progetto personale, fornito "così com'è", senza garanzie.
