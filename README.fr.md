<!-- source-sha256: 4652ab602d19bf42b8f23ee36101dcc3a56f16f9e0b5f3689e1a5c722e642231 -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

# aGoldenCapture

Captures d'écran, enregistrements d'écran et un éditeur, dans le style de ShareX. Pour Windows et Linux. Tout reste sur votre
ordinateur : rien n'est téléchargé.

- **Capture:** une région (fait glisser une zone ; sous Windows, cliquez sur une fenêtre et la sélection s'y ajuste), une région prédéfinie (la même zone à chaque fois), la fenêtre active (Windows), l'écran entier, ou depuis le presse-papiers. Une loupe affiche le pixel exact.
- **Record** l'écran ou une zone sous forme de vidéo MP4 (avec le son de l'ordinateur si vous l'activez), mettez en pause et reprenez, ou **Record GIF** : l'enregistrement est transformé en GIF sur votre ordinateur.
- **Keep aGoldenCapture out of captures** (Paramètres → Enregistrement, désactivé par défaut) : comme OBS, la fenêtre reste ouverte mais n'apparaît jamais dans les captures d'écran ou les enregistrements, ni dans les captures ou partages d'écran d'autres applications. Cette version le désactive une fois à l'ouverture, même si vous l'aviez activé.
- **Tools:** choisissez une couleur (copie son code), lisez un code QR, du texte à partir de l'écran (reconnaissance de texte propre à Windows, Windows uniquement).
- **The editor:** recadrez, flèches, lignes, boîtes, cercles, stylo, surligneur, texte, étapes numérotées, floutez et pixélisez, avec des calques, annuler et refaire. Ensuite, Enregistrez, Enregistrez sous, Copiez, ou Épinglez (le maintient au-dessus de tout).
- **The video / GIF editor:** découpez un enregistrement en parties, supprimez ou réorganisez-les, recadrez, ajustez la taille, la vitesse, inversez, avec ou sans son, puis enregistrez une copie MP4 ou GIF (l'original n'est jamais modifié).
- **History** liste tout ce qui a été capturé sur cet ordinateur, avec les Brouillons pour les modifications que vous avez enregistrées pour les terminer plus tard.
- **✨ Claude** (facultatif, désactivé : Paramètres → Claude, avec votre propre clé API Claude) : dans l'éditeur, copiez le texte dans une image, traduisez-le, expliquez-le, donnez-lui un nom, ou **Hide personal info** (floute les noms, adresses e-mail, numéros et visages qu'il trouve). Vous payez Anthropic pour cela, par requête.
- **AI stays out of sight until you want it.** Paramètres → **Show AI features** est désactivé par défaut : tant que vous ne l'activez pas, rien concernant l'IA n'apparaît dans l'application, chaque paramètre d'IA est désactivé et rien n'est jamais envoyé à une IA.
- **Nothing is switched on at first.** Chaque interrupteur dans les Paramètres est désactivé par défaut, et aucun raccourci n'est défini : choisissez les vôtres dans Paramètres → Raccourcis (par exemple `Ctrl+PrintScreen` pour une région).
- **Where a screenshot goes:** avec chaque interrupteur "Après une capture d'écran" désactivé, la fenêtre de l'application s'affiche et la nouvelle capture d'écran se trouve sous **Latest** et dans **History**, marquée "non enregistré", avec un bouton **Save**. Celle que vous ne sauvegardez pas est supprimée lorsque l'application se ferme ; activez **Keep it in the captures folder** pour conserver chaque capture (dans le dossier de captures : C:\Users\<you>\aGolden\aGoldenCapture\Files).

On Windows 11, si un raccourci `PrintScreen` ouvre l'outil de capture intégré à Windows, les Paramètres proposent de confier la touche à
aGoldenCapture (il désactive Paramètres → Accessibilité → Clavier → "Utiliser la touche Impr écran pour ouvrir la capture d'écran").
**Paramètres → Raccourcis → Prendre le contrôle de la touche Impr écran** (Windows 11, désactivé par défaut) fait cela de manière définitive : il désactive le même
paramètre Windows (avec `reg.exe`, dans les paramètres de votre propre compte) et la simple touche Impr écran fait ce que vous choisissez
(une région par défaut). La valeur du paramètre est conservée et restaurée lorsque vous désactivez l'option, ainsi qu'au Reset et à la
Désinstallation. Chaque fois qu'il modifie ce paramètre, Windows est informé que les paramètres du clavier ont changé (le même message que la page Paramètres
de Windows envoie, depuis le programme d'assistance de l'application), de sorte que Impr écran suit immédiatement ; si l'outil Windows s'ouvre toujours
(ou ne revient pas), déconnectez-vous de Windows et reconnectez-vous une fois. Lorsque aGoldenCapture n'est pas en cours d'exécution, Impr écran
ne fait rien. **Ouvrir le paramètre Windows** en dessous ouvre cette page des Paramètres Windows, pour le basculer ou le vérifier vous-même.
**Paramètres → Raccourcis → Réinitialiser les touches de capture** est utile lorsqu'une touche de capture ne répond plus : elle arrête une capture
qui s'est bloquée (jamais d'enregistrement en cours) et reprend les touches, sans fermer l'application. L'application le fait également
d'elle-même : lorsqu'une touche de capture est enfoncée et qu'une capture est bloquée depuis 20 secondes (pas de sélecteur à l'écran, pas
d'enregistrement), la capture bloquée est abandonnée et la nouvelle capture démarre ; une touche qu'elle n'a pas pu prendre est
demandée à nouveau toutes les 15 secondes. Un sélecteur ouvert ou un enregistrement ne sont jamais interrompus par cela. Rien n'est enregistré ou envoyé par l'un ou l'autre.
Sur Linux, certains environnements de bureau (la plupart des Wayland) ne permettent pas aux applications d'avoir des raccourcis ou de capturer l'écran sans demander : utilisez les
boutons dans l'application, ou l'icône de la barre d'état système.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 et 繁體中文. Tous sauf l'anglais ont été traduits avec un modèle d'IA local puis vérifiés : quelques lignes peuvent rester en anglais ou sembler un peu rigides. Les corrections sont les bienvenues (ouvrir un problème).

L'application s'ouvre dans la langue de votre appareil si elle est disponible, en anglais sinon. **Paramètres → Langue** la modifie à tout moment : un menu que vous pouvez replier, avec une barre de recherche, chaque langue écrite dans son propre nom. Tout le texte est dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Capture"></a><br><b>Capture</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Settings (everything off, no hotkeys, made-up paths)"></a><br><b>Settings (everything off, no hotkeys, made-up paths)</b></td></tr>
</table>

<sub>Les captures d'écran sont l'interface propre de l'application, générée à partir de ce code, prises en mode prévisualisation. Les chemins et fichiers affichés sont fictifs (`C:\Users\You\…`).</sub>

## Premier démarrage

La première fois que vous l'ouvrez (et une fois après une mise à jour), un **Start setup** court vous guide à travers chaque paramètre, un écran à la fois. Rien ne change à moins que vous ne le modifiiez ; **Skip the start setup** laisse tout tel quel, et Settings → Start setup → **Run the start setup again** le réaffiche. **Ask before quitting** (Settings, off) fait que la fermeture (X) et la sortie demandent une confirmation.

## Les outils

Les captures d'écran n'ont besoin de rien de plus. **Record GIF** et l'**video / GIF editor** utilisent deux outils gratuits, listés dans
**Settings → Tools** avec leur statut de détection et leur fonction :

- **ffmpeg** (nécessaire pour les deux). Sous Windows, **Get it** télécharge la version ffmpeg de BtbN
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)). Sous Linux, installez-le avec `sudo apt install ffmpeg`.
- **gifski** (optionnel, pour des GIFs de meilleure qualité ; sans lui, ffmpeg les crée). **Get it** (Windows et Linux) le télécharge depuis [gifski's GitHub releases](https://github.com/ImageOptim/gifski).

Get it ne fonctionne que lorsque vous cliquez dessus, et seulement après avoir spécifié le fichier, sa taille et sa source. Le fichier est vérifié
par rapport au SHA-256 fourni par GitHub, puis placé dans le dossier d'outils partagé aGolden (rien n'est installé dans le système).
Les téléchargements se font dans un dossier .downloads à l'intérieur du dossier d'outils partagé aGolden, vidé après chaque téléchargement. Chaque outil dispose également d'un bouton **Its website**.

Tools que vous obtenez avec **Télécharger** sont conservés dans un seul dossier, `%LOCALAPPDATA%\aGolden tools` (Linux : `~/.local/share/aGolden tools`). Les autres applications aGolden utilisent le même dossier, donc un outil que vous avez obtenu dans l'une d'elles est trouvé par les autres : obtenez-le une seule fois. Il est recherché en premier, puis le fichier que vous avez choisi, les dossiers d'installation habituels et PATH.

Vous avez déjà l'outil ailleurs ? L'application le trouve également dans ses dossiers d'installation habituels (version la plus récente en premier), dans les dossiers de winget, Chocolatey et Scoop, et sur votre PATH. Ou appuyez sur **Choisir un fichier…** pour indiquer votre copie (mémorisé sur cet appareil uniquement ; **Oublier mon choix** annule cela). Elle ne recherche jamais dans les dossiers propres des autres applications. Si un outil manque, Enregistreur GIF et l'éditeur indiquent lequel, au lieu d'échouer.

## Ne pas l'exécuter en tant qu'administrateur

aGoldenCapture n'a besoin d'aucun droit d'administrateur, et [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ne propose plus de l'ouvrir en tant qu'administrateur. Si vous l'ouvrez
vous-même (clic droit → Exécuter en tant qu'administrateur), **l'enregistrement d'une vidéo ou d'un GIF ne fonctionne pas** : Windows refuse
de confier l'écran à l'enregistreur d'un programme qui s'exécute en tant qu'administrateur (une limite du moteur sur lequel l'application est construite ;
les captures d'écran ne sont pas affectées). L'application le dit quand cela se produit : fermez-la, ouvrez-la normalement et enregistrez à nouveau.
Lorsque les captures sont triées par programme, un programme qui s'exécute lui-même en tant qu'administrateur est nommé par son nom de fichier.

## Installation

Téléchargez le dernier fichier depuis [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases) :

- **Windows:** `aGoldenCapture.exe` (rien à installer).
- **Linux:** `aGoldenCapture.AppImage` : autorisez-le à s'exécuter en tant que programme (`chmod +x`), puis démarrez-le.

L'application ne vérifie les mises à jour que lorsque vous le demandez (Paramètres → Vérifier les mises à jour), ou à chaque ouverture si vous l'activez. Une nouvelle version qu'elle trouve n'est installée que lorsque vous appuyez sur Mettre à jour, à moins que vous n'activiez **Installer immédiatement lorsque j'appuie sur Vérifier les mises à jour** (Paramètres → Mises à jour, désactivé par défaut).

Le .exe et l'AppImage s'exécutent à partir de n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : ce que l'application conserve est dans
son propre dossier (voir [Où elle conserve les choses](#where-it-keeps-things)), jamais à côté.

## Ce qu'elle envoie sur Internet

Par défaut, il ne se lance pas tout seul : rien ne se charge quand il s'ouvre (la vérification orthographique est désactivée). Vos captures d'écran et
enregistrements ne quittent jamais votre ordinateur. **Le texte à l'écran** utilise la reconnaissance de texte propre à Windows et **Lire un code QR**
utilise un lecteur de QR code intégré à l'application : les deux fonctionnent uniquement sur votre ordinateur et ne se connectent jamais (un code QR contenant un lien ne
l'ouvre que si vous cliquez sur sa notification).

- **✨ Claude** (uniquement si vous l'activez, ajoutez votre clé et l'utilisez dans l'éditeur) : l'image dans l'éditeur (réduite) et ce que vous avez demandé sont envoyés à l'API d'Anthropic avec votre clé.
- **Obtenir** (uniquement lorsque vous appuyez dessus et confirmez) : demande à la page des versions de ce projet sur GitHub (api.github.com) la dernière
  version, puis télécharge ce fichier.
- **Vérifier les mises à jour** : demande à la page des versions de ce dépôt la dernière version.
- **Son site web** : ouvre le site web de l'outil dans votre navigateur, uniquement lorsque vous cliquez dessus.
- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications aGolden publiques, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée par défaut) ajoute une barre qui parcourt ces applications. Les deux sont
  de simples liens : rien n'est chargé ou envoyé tant que vous n'en cliquez pas sur un.

## Où il stocke les données

- **Windows:** tout ce que l'application conserve se trouve dans un dossier de votre compte Windows, `C:\Users\<you>\aGolden\aGoldenCapture` :
  `Settings` (ses paramètres, la liste de l'historique, les brouillons de modifications non terminées, votre clé API Claude si vous en ajoutez une), `Files` (vos captures, sauf si vous choisissez un autre dossier dans Paramètres → Fichiers) et, si l'application a besoin d'un programme d'assistance, `bin` (vérifié par son
  SHA-256 avant chaque démarrage ; rien n'est exécuté à partir d'un dossier temporaire). Seul votre compte peut y accéder, de sorte que chaque compte
  sur un PC partagé a le sien.
- **Linux:** c'est la même chose, dans `~/aGolden/aGoldenCapture`.
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se déplace jamais
  tout seul.
- **Venant d'une version antérieure:** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`);
  l'ancien dossier n'est supprimé qu'après vérification de la copie. Un dossier de fichiers qu'une version antérieure utilisait et qui contient encore des
  fichiers continue d'être utilisé (rien ne se déplace tout seul). **Settings → Files** affiche alors ce dossier comme *(dossier par défaut plus ancien, toujours
  utilisé)* avec un bouton **Déplacer vers le dossier aGolden** : il vous demande si vous souhaitez déplacer les captures que l'application y a enregistrées
  (**Les déplacer** / **Les laisser où ils sont** ; tout le reste dans ce dossier reste), et les nouvelles captures sont alors enregistrées dans `Files`.
- **Les clés (votre clé API Claude) sont conservées chiffrées:** sur Windows avec la protection propre à Windows pour votre compte (DPAPI), sur Linux dans le
  trousseau système (sans trousseau : uniquement pendant l'exécution de l'application, vous devrez donc la saisir à nouveau la prochaine fois).
  Une clé qu'une version antérieure conservait en texte clair est chiffrée la première fois qu'elle est lue.

**Settings → Files → Change…** permet de choisir un autre dossier ; **Use the default** permet de revenir en arrière. Lorsque vous le modifiez, l'application vous demande si vous souhaitez déplacer ce qui est déjà enregistré : seuls les captures qu'elle y a enregistrées (ceux de son Historique) sont déplacés ; tout le reste dans ce dossier reste, et s'il n'y a rien de sa propre création, rien n'est demandé. Settings → **This app's folder** → **Open** affiche l'emplacement de l'application elle-même.

## Ce qui est écrit sur votre ordinateur

Pendant que l'appli est en cours d'exécution, elle vérifie environ deux fois par seconde l'existence de deux petits fichiers de note dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant une mise à jour, une désinstallation ou la fermeture de l'appli, ou par une deuxième copie de cette appli lorsque vous choisissez **Forcer la fermeture** (la copie ouverte se ferme alors normalement), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'appli alors qu'elle est déjà ouverte (elle se place au premier plan). L'appli supprime la note et n'en lit rien ; elle supprime également un fichier résiduel au démarrage. Rien n'est envoyé en ligne.

Vos captures dans C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux : ~/aGolden/aGoldenCapture/Files ; ou le dossier que vous choisissez ; captures d'écran uniquement lorsque **Conserver dans le dossier des captures** est activé) ; dans son dossier `Settings` : ses paramètres, l'historique, les brouillons de modifications non terminées, votre clé API Claude (uniquement si vous en ajoutez une) et l'emplacement des outils que vous avez choisis avec Choisir un fichier… ; pendant qu'un GIF ou une modification est en cours, un dossier temporaire propre à elle, supprimé une fois terminé ; téléchargements d'outils dans un dossier .downloads à l'intérieur du dossier d'outils aGolden partagé (vidé après chaque téléchargement).

**Modifications apportées à Windows (Windows 11, uniquement avec Paramètres → Raccourcis → Prendre le contrôle de la touche Impr écran) :** une valeur dans les paramètres de votre propre compte, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, définie sur 0 avec l'outil `reg.exe` de Windows. La valeur précédente est conservée et rétablie lorsque vous désactivez l'interrupteur, ainsi qu'avec Réinitialiser et Désinstaller. Si vous supprimez l'appli manuellement alors que l'interrupteur est activé, désactivez-le d'abord, ou rétablissez cette valeur vous-même (Paramètres Windows → Accessibilité → Clavier → *Utiliser la touche Impr écran pour ouvrir la capture d'écran*).

**Programmes qu'elle démarre (nouveaux) :** `reg.exe` (uniquement pour cet interrupteur : lit, définit ou supprime cette seule valeur). Son propre assistant indique également à Windows que le paramètre a changé, de sorte que la touche Impr écran est suivie immédiatement.

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre aspect. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle intégrée l'indique d'abord, avec ce qu'elle fait : lors de l'installation d'une mise à jour (**Mise à jour vers v…**, **Forcer la mise à jour**, ou **Installer immédiatement lorsque je clique sur Vérifier les mises à jour** : l'invite de commande Windows attend que l'application se ferme, place la nouvelle version à la place de l'ancien .exe, rouvre l'application et se ferme), et pour **Réinitialiser l'application** / **Désinstaller** dans la Zone de danger (elle termine le travail une fois que l'application a fermé).

**Forcer la fermeture** (proposée lorsque vous ouvrez une deuxième copie alors qu'une autre est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande confirmation. Ce n'est qu'après avoir cliqué sur **Oui** que l'application démarre Windows PowerShell une seule fois, sans fenêtre, pour demander à Windows les droits d'administrateur (Windows affiche sa propre question) et fermer cette copie ; rien d'autre n'est exécuté. **Non** laisse tout tel quel.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activée) comporte une case à cocher **Ne plus demander** : la cocher et cliquer sur **Quitter** désactive **Demander avant de quitter**, et les Paramètres permettent de le réactiver. Aucune autre fenêtre contextuelle ne comporte une telle case ; la Zone de danger et tout ce qui déplace ou supprime des fichiers demandent confirmation à chaque fois.

## Vérifiez par vous-même

- **Le code :** tout ce que l'application exécute se trouve dans ce dépôt (`desktop/` et `web/`).
- **Construit par GitHub :** chaque version est créée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les propres machines de GitHub (Windows et Linux) ; rien n'est téléchargé manuellement. Chaque version indique le commit et renvoie vers la construction exacte.
- **Attestations signées :** GitHub signe un enregistrement de la construction qui a créé chaque fichier. Avec l'[GitHub CLI](https://cli.github.com) :

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 et VirusTotal :** chaque version indique le SHA-256 de chaque fichier et renvoie vers son analyse VirusTotal (environ 70 moteurs antivirus).
- **Pas de serveur de logs :** l'application n'a aucune adresse à laquelle envoyer des logs ou des rapports.

## Suppression

> ⚠️ **Réinitialiser l'application** et **Désinstaller** sont irréversibles : ils suppriment votre historique de captures, les brouillons de vos modifications et ses paramètres, y compris votre clé API Claude. **Les fichiers que vous avez sauvegardés restent** à moins que vous ne cochiez la case ci-dessous.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
vous le demande une fois de plus et montre exactement ce qui part et ce qui reste ; rien ne se passe tant que vous ne dites pas Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et l'ouvre à nouveau.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et au démarrage de Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve dans le dossier de l'application ; sinon, supprimez-le vous-même).
  **Les captures que vous avez sauvegardées restent**, à moins que vous ne cochiez **Supprimer également mes fichiers sauvegardés (N fichiers, X Mo)** (non coché par défaut). Un dossier que vous
  avez choisi vous-même reste toujours. Le dossier de l'application ne disparaît que s'il ne contient plus rien.
- Les deux rétablissent d'abord le paramètre Windows *Utiliser la touche Impr écran pour ouvrir la capture d'écran* si l'application l'a modifié.

**Manuellement :**

**Windows :** Fermez-la (également depuis la barre d'état système) et supprimez `aGoldenCapture.exe` où vous l'avez placé, puis `C:\Users\<vous>\aGolden\aGoldenCapture`
(son dossier `Files` contient ce que vous avez sauvegardé : conservez-le si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord. Si vous avez activé *Prendre le contrôle de la touche Impr écran*, désactivez-le également d'abord. Les outils que vous avez obtenus avec *Obtenir* se trouvent dans `%LOCALAPPDATA%\aGolden tools` (d'autres applications aGolden les utilisent également : ne le supprimez que si aucune n'en a besoin).

**Linux :** Fermez-la (également depuis la barre d'état système) et supprimez `aGoldenCapture.AppImage`, puis `~/aGolden/aGoldenCapture`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau système y reste jusqu'à ce que vous la supprimiez
avec l'application de trousseau de votre bureau. Les outils se trouvent dans `~/.local/share/aGolden tools`.

## Licences

ffmpeg et gifski ne font pas partie de l'application : vous les obtenez vous-même, auprès de leurs créateurs respectifs, sous leurs propres licences
(ffmpeg : GPL dans les builds de BtbN ; gifski : AGPL-3.0). Le fichier de licence d'un outil est conservé à côté de celui-ci dans le dossier de l'application lorsque son
téléchargement en contient un.

## Qu'est-ce qui a changé

Voir [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, voir [LICENSE](LICENSE) (ffmpeg et gifski ont leurs propres licences, mentionnées ci-dessus). Projet personnel, fourni tel quel, sans garantie.
