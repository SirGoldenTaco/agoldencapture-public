<!-- source-sha256: 9c4f0a62793081786f3f9a848f2dee94fd544ee220d5734231cb7138d6b802ca -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCapture" width="100%"></p>

# aGoldenCapture

Captures d'écran, enregistrements d'écran et un éditeur, dans le style de ShareX. Pour Windows et Linux. Tout reste sur votre
ordinateur : rien n'est téléversé.

- **Capturer :** une région (glissez une zone ; sous Windows, cliquez sur une fenêtre et la sélection s’ajuste dessus), une région prédéfinie (la même zone à chaque fois), la fenêtre active (Windows), le plein écran, ou depuis le presse-papiers. Une loupe affiche le pixel exact.
- **Enregistrer** l’écran ou une zone en vidéo MP4 (avec le son de l’ordinateur si vous l’activez), le mettre en pause et le reprendre, ou **Enregistrer un GIF** : l’enregistrement est transformé en GIF sur votre ordinateur.
- **Conserver aGoldenCapture hors des captures** (Paramètres → Enregistrement, désactivé par défaut) : comme OBS, la fenêtre reste ouverte mais n’apparaît jamais dans les captures d’écran ou les enregistrements, y compris dans les captures ou partages d’écran d’autres applications. Cette version le désactive une seule fois à la première ouverture, même si vous l’aviez activé.
- **Outils :** choisir une couleur (copie son code), lire un code QR, extraire le texte de l’écran (reconnaissance de texte native de Windows, Windows uniquement).
- **L’éditeur :** recadrer, flèches, lignes, rectangles, cercles, stylo, surligneur, texte, étapes numérotées, flou et pixelisation, avec calques, annuler et rétablir. Puis Enregistrer, Enregistrer sous, Copier, ou Épingler (le garde au-dessus de tout).
- **L’éditeur vidéo / GIF :** couper un enregistrement en parties, les supprimer ou les réordonner, recadrer, redimensionner, vitesse, inversion, avec ou sans son, puis enregistrer une copie MP4 ou GIF (l’original n’est jamais modifié).
- **Historique** liste tout ce qui a été capturé sur cet ordinateur, avec des Brouillons pour les modifications que vous avez enregistrées pour les terminer plus tard. **Rechercher les mots dans mes captures d’écran** (Windows, désactivé) : la reconnaissance de texte native de Windows lit chaque image une fois, sur cet ordinateur, pour que la recherche dans l’Historique les trouve selon leur contenu.
- **Capture défilante (Windows) :** choisissez une zone, appuyez sur Démarrer, et l’application fait défiler la molette de la souris dessus toute seule et assemble les vues en une seule image haute (elle n’envoie jamais de touches ni de clics).
- **Plein écran :** tous les écrans en une seule image, ou le moniteur que vous choisissez (ou celui sur lequel se trouve la souris).
- **Enregistrements :** votre micro (mélangé au son de l’ordinateur) et votre webcam dans une bulle ronde, tous deux désactivés ; déplacez et redimensionnez la zone d’enregistrement.
- **Le rendre joli** (un fond, une marge autour, des coins arrondis, une ombre, un cadre) et **Mettre en avant** (un projecteur, une loupe) dans l’éditeur.
- **Page entière (Brave et autres navigateurs Chromium, désactivé) :** une extension de navigateur dessine une page web entière et la transmet à l’application. Paramètres → Extension de navigateur (Page entière) → **Autoriser l’extension de navigateur à transmettre des pages à l’application** est désactivé au départ ; une fois activé, l’application écrit l’extension dans `C:\Users\<you>\aGolden\aGoldenCapture\extension` et n’écoute que sur cet ordinateur (`127.0.0.1`, ports 47613–47616 ou un port libre), ne prenant une image que depuis l’extension avec la clé fournie par l’application. Vous la chargez vous-même (brave://extensions → Mode développeur → Charger non empaqueté).
- **Sauvegarde (facultatif, désactivé) :** des copies des paramètres de cette application dans les emplacements de votre choix : un dossier (les dossiers OneDrive, Google Drive et Dropbox fonctionnent aussi), une clé USB, ou WebDAV / Nextcloud (une adresse que vous saisissez). Vos clés ne sont incluses dans une copie que si vous la verrouillez avec un mot de passe (AES-256-GCM).
- **Paramètres → Journaux :** l’application conserve une liste courte de ses propres erreurs uniquement sur cet ordinateur (`Settings\logs\errors.txt`, au maximum 512 Ko) ; rien n’est envoyé. **Exporter mes journaux** sauvegarde une copie avec votre nom d’utilisateur, le nom de cet ordinateur, votre dossier personnel, vos adresses e-mail et internet, et vos clés retirées, et l’affiche avant de l’enregistrer.
- **✨ IA (facultatif, désactivé : Paramètres → IA/Internet démarre sur Désactivé).** Dans l’éditeur : copier le texte d’une image, le traduire, l’expliquer, le nommer, ou **Masquer les informations personnelles** (floute les noms, e-mails, numéros et visages qu’il trouve). C’est à vous de choisir qui répond : **Claude** (votre propre clé, `api.anthropic.com`), **OpenRouter** (votre propre clé, `openrouter.ai` ; les modèles gratuits sont exécutés par des fournisseurs qui peuvent conserver ce que vous envoyez, et la carte l’indique), **Autre service** (toute adresse et clé compatibles OpenAI que vous saisissez) ou **Sur cet ordinateur** (Ollama sur `127.0.0.1:11434` : rien ne quitte votre ordinateur). Chaque carte indique où les données vont et ce qui est envoyé.
- **L’IA reste invisible tant que vous ne la voulez pas.** Paramètres → **Afficher les fonctions IA** est désactivé au départ : tant que vous ne l’activez pas, rien concernant l’IA n’apparaît nulle part dans l’application, tous les paramètres IA sont désactivés, et rien n’est jamais envoyé à une IA.
- **Rien n’est activé au départ.** Chaque interrupteur dans Paramètres démarre sur désactivé, et aucun raccourci n’est défini : choisissez les vôtres dans Paramètres → Raccourcis (par exemple `Ctrl+PrintScreen` pour une région).
- **Où va une capture d’écran :** avec tous les interrupteurs « Après une capture d’écran » désactivés, la fenêtre de l’application s’ouvre et la nouvelle capture d’écran se trouve sous **Dernières** et dans **Historique**, marquée « non enregistrée », avec un bouton **Enregistrer**. Celle que vous n’enregistrez pas est supprimée à la fermeture de l’application ; activez **Conserver dans le dossier des captures** pour conserver toutes les captures (dans le dossier des captures : C:\Users\<you>\aGolden\aGoldenCapture\Files).

Sur Windows 11, si un raccourci `PrintScreen` ouvre l'outil de capture de Windows, Paramètres propose de confier la touche à
aGoldenCapture (il désactive Paramètres → Accessibilité → Clavier → « Utiliser la touche Impr écran pour ouvrir la capture d'écran »).
**Paramètres → Raccourcis → Prendre le contrôle de la touche Impr écran** (Windows 11, désactivé par défaut) le fait de manière permanente : il désactive le même
paramètre Windows (avec `reg.exe`, dans les paramètres de votre propre compte) et la touche Impr écran simple fait ce que vous choisissez
(une région par défaut). L'état antérieur du paramètre est conservé et rétabli lorsque vous désactivez l'interrupteur, ainsi que lors de la
Réinitialisation et du Désinstallation. Chaque fois qu'il modifie ce paramètre, Windows est informé que les paramètres du clavier ont changé (le même message que la page
Paramètres de Windows envoie elle-même, depuis le programme d'assistance de l'application), afin que la touche Impr écran suive immédiatement ; si l'outil de
Windows s'ouvre toujours (ou ne revient pas), déconnectez-vous de Windows puis reconnectez-vous une fois. Tant que aGoldenCapture n'est pas en cours d'exécution, la touche Impr écran
ne fait rien. **Ouvrir le paramètre Windows** en dessous ouvre cette page des Paramètres de Windows, pour le modifier ou le vérifier vous-même.
**Paramètres → Raccourcis → Réinitialiser les raccourcis de capture** est prévu pour le cas où une touche de capture ne fait plus rien : il arrête une capture
bloquée (jamais une enregistrement en cours) et reprend les touches, sans fermer l'application. L'application effectue
également cela par elle-même : lorsqu'une touche de capture est pressée et qu'une capture est bloquée depuis 20 secondes (aucun sélecteur à l'écran, aucun
enregistrement), la capture bloquée est abandonnée et la nouvelle capture démarre ; une touche qu'elle n'a pas pu reprendre est
demandée à nouveau toutes les 15 secondes. Un sélecteur ouvert ou un enregistrement n'est jamais interrompu par cela. Rien n'est enregistré ou envoyé par l'un ou l'autre.
Sur Linux, certains bureaux (la plupart des bureaux Wayland) n'autorisent pas les applications à avoir des raccourcis ou à capturer l'écran sans demander : utilisez les
boutons dans l'application, ou l'icône de la zone de notification.

## Langues

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 et 繁體中文. Toutes sauf l'anglais ont été traduites avec un modèle d'IA local puis
vérifiées : quelques lignes peuvent rester en anglais ou sonner un peu raides. Les corrections sont les bienvenues (ouvrez un issue).

L'application s'ouvre dans la langue de votre appareil si elle est disponible, sinon en anglais. **Paramètres → Language** permet de la modifier à tout moment : un menu repliable, avec une boîte de recherche, chaque langue écrite dans sa propre langue. Tout le texte se trouve dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements spéciaux

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Capturer"></a><br><b>Capturer</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Paramètres (tout désactivé, aucun raccourci clavier, chemins fictifs)"></a><br><b>Paramètres (tout désactivé, aucun raccourci clavier, chemins fictifs)</b></td></tr>
</table>

<sub>Les captures d'écran sont l'interface de l'application elle-même, générée à partir de ce code, prises en mode aperçu. Les chemins et fichiers affichés sont fictifs (`C:\Users\You\…`).</sub>

## Première ouverture

La première fois que vous l'ouvrez (et une fois après une mise à jour), une courte **Start setup** parcourt chaque paramètre, un écran à la fois. Rien ne change à moins que vous ne le modifiiez ; **Skip the start setup** laisse tout en l'état, et Paramètres → Start setup → **Run the start setup again** l'affiche à nouveau. **Ask before quitting** (Paramètres, désactivé) fait en sorte que X et Quit demandent d'abord confirmation.

## Les outils

Les captures d'écran n'ont besoin de rien d'autre. **Enregistrer un GIF** et l'**éditeur vidéo / GIF** utilisent deux outils gratuits, répertoriés dans
**Paramètres → Outils** avec l'indication s'ils sont trouvés et à quoi ils servent :

- **ffmpeg** (nécessaire pour ces deux-là). Sur Windows, **Obtenir** télécharge la build ffmpeg de BtbN
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)). Sur Linux, installez-le avec `sudo apt install ffmpeg`.
- **gifski** (facultatif, les GIF les plus beaux ; sans lui, ffmpeg les crée). **Obtenir** (Windows et Linux) le télécharge
  depuis [gifski's GitHub releases](https://github.com/ImageOptim/gifski).

Obtenir ne fonctionne que lorsque vous l'activez, et seulement après avoir indiqué quel fichier, quelle taille, et d'où. Le fichier est vérifié
d'abord par rapport à la SHA-256 que GitHub fournit pour lui, puis placé dans le dossier d'outils aGolden partagé (rien n'est installé dans le système).
Les téléchargements vont dans un dossier .downloads à l'intérieur du dossier d'outils aGolden partagé, vidé après chacun. Chaque outil a également un bouton **Son site web**.

Les outils obtenus avec **Obtenir** sont conservés dans un seul dossier, `%LOCALAPPDATA%\aGolden tools` (Linux : `~/.local/share/aGolden tools`). Les autres applications aGolden utilisent le même dossier, donc un outil obtenu dans l'une d'entre elles est trouvé par les autres : obtenez-le une seule fois. C'est le premier endroit consulté, puis le fichier que vous avez choisi, les dossiers d'installation habituels et le PATH.

Vous avez déjà un outil ailleurs ? L'application le trouve également dans ses dossiers d'installation habituels (la version la plus récente en premier), dans les dossiers de winget, Chocolatey et Scoop, et sur votre PATH. Ou appuyez sur **Choisir un fichier…** pour pointer vers votre copie (souvenez-vous que c'est uniquement sur cet appareil ; **Forget my choice** annule cela). Il ne cherche jamais dans les dossiers propres aux autres applications. Si un outil manque, Enregistrer un GIF et l'éditeur indiquent lequel, au lieu d'échouer.

## Ne pas l'exécuter en tant qu'administrateur

aGoldenCapture n'a pas besoin de droits d'administrateur, et [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ne propose plus de l'ouvrir en tant qu'administrateur. Si vous l'ouvrez
vous-même de cette manière (clic droit → Exécuter en tant qu'administrateur), **l'enregistrement d'une vidéo ou d'un GIF ne fonctionne pas** : Windows refuse
de transmettre l'écran à l'enregistreur d'un programme qui s'exécute en tant qu'administrateur (une limitation du moteur sur lequel l'application est construite ;
les captures d'écran ne sont pas affectées). L'application l'indique lorsque cela se produit : fermez-la, ouvrez-la de manière normale, puis enregistrez à nouveau.
Lorsque les captures sont triées par programme, un programme qui s'exécute lui-même en tant qu'administrateur est nommé par son nom de fichier.

## Installation

Téléchargez le fichier le plus récent depuis [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases) :

- **Windows :** `aGoldenCapture.exe` (rien à installer).
- **Linux :** `aGoldenCapture.AppImage` : autorisez-le à s'exécuter en tant que programme (`chmod +x`), puis lancez-le.

L'application vérifie les mises à jour uniquement lorsque vous le demandez (Paramètres → Check for updates), ou à chaque ouverture si vous activez cette option. Une nouvelle version trouvée n'est installée que lorsque vous appuyez sur Mettre à jour, sauf si vous activez **Install right away when I press Check for updates** (Paramètres → Updates, désactivé par défaut).

Le .exe et l'AppImage s'exécutent depuis n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : ce que l'application conserve se trouve dans
son propre dossier (voir [Where it keeps things](#where-it-keeps-things)), jamais à côté.

## Ce qu'il envoie sur Internet

De lui-même : rien. Rien n'est chargé depuis Internet à l'ouverture (le correcteur orthographique est désactivé). Vos captures d'écran et
enregistrements ne quittent jamais votre ordinateur. **Texte de l'écran** utilise la reconnaissance de texte propre à Windows et **Lire un code QR**
utilise un lecteur de code QR intégré à l'application : les deux fonctionnent uniquement sur votre ordinateur et ne passent jamais en ligne (un code QR contenant un lien ne
l'ouvre que si vous cliquez sur sa notification).

- **✨ AI** (uniquement si vous en choisissez un, ajoutez sa clé et l'utilisez dans l'éditeur) : l'image dans l'éditeur (réduite) et votre demande sont envoyées à l'IA que vous avez choisie : `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), l'adresse que vous avez saisie (Autre service) ou nulle part hors de cet ordinateur (Sur cet ordinateur, `127.0.0.1:11434`). **Test** et **Refresh** demandent à ce service sa liste de modèles.
- **Backup to WebDAV / Nextcloud (uniquement si vous ajoutez cet emplacement) :** la copie des paramètres est envoyée à l'adresse que vous avez saisie, avec le nom d'utilisateur et le mot de passe d'application que vous avez fournis.
- **Full page :** ce n'est pas Internet : avec son interrupteur activé, l'application écoute sur `127.0.0.1` pour l'extension dans votre propre navigateur, uniquement sur cet ordinateur.
- **Obtenir** (uniquement lorsque vous appuyez dessus et répondez oui) : demande à la page des publications GitHub de cet outil (api.github.com) la dernière
  version, puis télécharge ce fichier unique.
- **Check for updates :** demande à la page des publications de ce dépôt la dernière version.
- **Son site web :** ouvre le site web de l'outil dans votre navigateur, uniquement lorsque vous cliquez dessus.
- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications publiques aGolden, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Show the aGoldenHub bar at the bottom of the app** (désactivé au départ) ajoute une barre qui parcourt ces applications. Les deux sont
  de simples liens : rien n'est chargé ou envoyé tant que vous ne cliquez pas sur l'un d'eux.

## Où l'application range les choses

- **Windows :** tout ce que l'application conserve se trouve dans un seul dossier de votre propre compte Windows, `C:\Users\<you>\aGolden\aGoldenCapture` :
  `Settings` (ses paramètres, la liste de l'historique, les brouillons de modifications inachevées, vos clés IA si vous en ajoutez, sa liste d'erreurs dans `logs`, les copies de sauvegarde conservées sur cet ordinateur), `extension` (uniquement lorsque l'interrupteur de la page Full est activé), `Files` (vos captures, sauf si vous choisissez un autre dossier dans Paramètres → Fichiers) et, si l'application a besoin d'un programme d'assistance, `bin` (vérifié par rapport à son
  SHA-256 avant chaque démarrage ; rien n'est exécuté depuis un dossier temporaire). Seuls votre compte peut y accéder, donc chaque compte
  sur un PC partagé a le sien.
- **Linux :** idem, dans `~/aGolden/aGoldenCapture`.
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne
  se déplace jamais tout seul.
- **En provenance d'une version antérieure :** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`) ;
  l'ancien dossier est supprimé uniquement après vérification de la copie. Un dossier de fichiers utilisé par une version antérieure qui contient
  encore des fichiers continue d'être utilisé (rien ne se déplace tout seul). **Paramètres → Fichiers** affiche alors ce dossier comme *(dossier par défaut plus ancien, toujours
  en usage)* avec un bouton **Déplacer vers le dossier aGolden** : il demande si vous souhaitez déplacer les captures que l'application y a enregistrées
  (**Les déplacer** / **Les laisser où elles sont** ; tout le reste dans ce dossier reste en place), et les nouvelles captures iront ensuite dans `Files`.
- **Les clés (vos clés IA) sont conservées chiffrées :** sur Windows avec la protection propre à Windows pour votre compte (DPAPI), sur Linux dans le
  trousseau de clés système (sans trousseau de clés : uniquement pendant que l'application est en cours d'exécution, vous devez donc les saisir à nouveau la prochaine fois).
  Une clé conservée en texte brut par une version antérieure est chiffrée lors de sa première lecture.

**Paramètres → Fichiers → Modifier…** permet de choisir un autre dossier ; **Utiliser le dossier par défaut** revient en arrière. Lorsque vous le modifiez, l'application demande si vous souhaitez déplacer ce qui a déjà été enregistré : seules les captures qu'elle y a enregistrées (celles de son Historique) sont déplacées ; tout le reste dans ce dossier reste en place, et s'il n'y a rien de son propre fait, aucune question n'est posée. Paramètres → **Dossier de cette application** → **Ouvrir** montre l'emplacement de l'application elle-même.

## Ce qu'il écrit sur votre ordinateur

Pendant que l'application est en cours d'exécution, elle recherche environ deux fois par seconde deux petits fichiers de notes dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, de désinstaller ou de fermer l'application, ou par une seconde copie de cette application lorsque vous choisissez **Force close** (la copie ouverte se ferme alors de manière normale), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application là-bas alors qu'elle est déjà ouverte (elle passe alors au premier plan). L'application supprime la note et n'y lit rien ; elle supprime également une note résiduelle au démarrage. Rien n'est envoyé en ligne.

Vos captures dans C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux : ~/aGolden/aGoldenCapture/Files ; ou le dossier que vous choisissez ; captures d'écran uniquement lorsque **Keep it in the captures
folder** est activé) ; dans son dossier `Settings` : ses paramètres, la liste de l'historique, les brouillons de modifications inachevées, vos clés IA (uniquement si vous en ajoutez), sa liste d'erreurs (`logs\errors.txt`) et l'emplacement des outils que vous avez choisis avec Choisir un fichier… ; pendant qu'un GIF ou une modification est en cours de création, un dossier temporaire dédié, supprimé une fois terminé ; les téléchargements d'outils dans un dossier .downloads à l'intérieur du dossier d'outils aGolden partagé (vidé après chaque téléchargement).

**Modifications apportées à Windows (Windows 11, uniquement avec Paramètres → Raccourcis → Prendre le contrôle de la touche Impr écran activé) :** une valeur dans les paramètres de votre propre compte, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, définie sur 0 avec `reg.exe` de Windows. La valeur précédente est conservée et rétablie lorsque vous désactivez l'interrupteur, ainsi que par Réinitialiser et Désinstaller. Si vous supprimez l'application manuellement alors que l'interrupteur est activé, désactivez-le d'abord, ou rétablissez vous-même cette valeur (Paramètres Windows → Accessibilité → Clavier → *Utiliser la touche Impr écran pour ouvrir la capture d'écran*).

**Programmes qu'il lance (nouveaux) :** `reg.exe` (uniquement pour cet interrupteur : lit, définit ou supprime cette valeur unique). Son propre utilitaire indique également à Windows que ce paramètre a changé, afin que la touche Impr écran suive immédiatement.

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre style. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle de l'application l'indique d'abord, en précisant ce qu'elle fait : pendant l'installation d'une mise à jour (**Mettre à jour vers v…**, **Mise à jour forcée** ou **Installer immédiatement lorsque je clique sur Vérifier les mises à jour** : l'invite de commandes de Windows attend que l'application se ferme, remplace l'ancien .exe par la nouvelle version, rouvre l'application puis se ferme elle-même), et pour **Réinitialiser l'application** / **Désinstaller** dans la zone de danger (elle termine le travail une fois que l'application est fermée).

**Forcer la fermeture** (proposé lorsque vous ouvrez une deuxième copie alors qu'une est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande d'abord. Ce n'est qu'après **Oui** que l'application lance Windows PowerShell une fois, sans fenêtre, pour demander à Windows des droits d'administrateur (Windows affiche sa propre question) et fermer cette copie ; rien d'autre n'est exécuté. **Non** laisse tout en l'état.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activé) comporte une case **Ne plus demander** : en la cochant et en appuyant sur **Quitter**, **Demander avant de quitter** est désactivé, et Paramètres le réactive. Aucune autre fenêtre contextuelle n'a de telle case ; la zone de danger et tout ce qui déplace ou supprime des fichiers demande à chaque fois.

## Vérification par vous-même

- **Le code :** tout ce que l'exécute l'application se trouve dans ce dépôt (`desktop/` et `web/`).
- **Construit par GitHub :** chaque version est générée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les machines de GitHub (Windows et Linux) ; rien n'est téléversé manuellement. Chaque version indique le commit et renvoie vers la compilation exacte.
- **Attestations signées :** GitHub signe un enregistrement indiquant quelle compilation a généré chaque fichier. Avec la [GitHub CLI](https://cli.github.com) :

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 and VirusTotal :** chaque version répertorie le SHA-256 de chaque fichier et lie à son analyse VirusTotal (environ 70 moteurs antivirus).
- **Aucun serveur de journaux :** l'application n'a pas d'adresse à laquelle envoyer des journaux ou des rapports.

## Suppression

> ⚠️ **Réinitialiser l'application** et **Désinstaller** sont irréversibles : ils suppriment votre historique de captures, les brouillons de modifications inachevées et ses paramètres, ainsi que votre clé API Claude. **Les fichiers que vous avez enregistrés restent** sauf si vous cochez la case ci-dessous.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
demande une dernière fois et affiche exactement ce qui part et ce qui reste ; rien ne se passe si vous ne dites pas Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et le rouvre.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et le démarrage avec Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est supprimé uniquement s'il se trouve dans le dossier de l'application ; sinon, supprimez-le vous-même).
  **Les captures que vous avez enregistrées restent**, sauf si vous cochez **Supprimer également mes fichiers enregistrés (N fichiers, X Mo)** (non cochée par défaut). Un dossier que
  vous avez choisi vous-même reste toujours. Le dossier de l'application est supprimé uniquement s'il ne contient plus rien.
- Les deux restaurent d'abord le paramètre Windows *Utiliser la touche Impr écran pour ouvrir la capture d'écran* si l'application l'a modifié.

**Manuellement :**

**Windows :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenCapture.exe` où que vous l'ayez placé, puis `C:\Users\<vous>\aGolden\aGoldenCapture`
(son dossier `Files` contient ce que vous avez enregistré : gardez-le si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord. Si vous avez activé *Prendre le contrôle de la touche Impr écran*, désactivez-le aussi d'abord. Les outils obtenus avec *Obtenir* se trouvent dans `%LOCALAPPDATA%\aGolden tools` (d'autres applications aGolden les utilisent aussi : supprimez-le uniquement si aucune n'en a besoin).

**Linux :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenCapture.AppImage`, puis `~/aGolden/aGoldenCapture`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau de clés système y reste jusqu'à ce que vous la supprimiez
avec l'application de trousseau de clés de votre bureau. Les outils se trouvent dans `~/.local/share/aGolden tools`.

## Licences

ffmpeg et gifski ne font pas partie de l'application : vous les obtenez vous-même, auprès de leurs créateurs, sous leurs propres licences
(ffmpeg : GPL dans les builds de BtbN ; gifski : AGPL-3.0). Le fichier de licence d'un outil est conservé à côté de lui dans le dossier de l'application lorsque son
téléchargement en contient un.

## Ce qui a changé

Voir [CHANGELOG.md](CHANGELOG.md). Dans l'app : **Paramètres → Proposer une idée ou signaler un bug** (ouvre cette page ; l'app elle-même n'envoie rien).

## Licence

MIT, voir [LICENSE](LICENSE) (ffmpeg et gifski ont leurs propres licences, ci-dessus). Un projet de loisir, fourni en l'état, sans garantie.
