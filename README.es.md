<!-- source-sha256: 9c4f0a62793081786f3f9a848f2dee94fd544ee220d5734231cb7138d6b802ca -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCapture" width="100%"></p>

# aGoldenCapture

Capturas de pantalla, grabaciones de pantalla y un editor, al estilo de ShareX. Para Windows y Linux. Todo se queda en tu
ordenador: nada se sube.

- **Capturar:** una región (arrastra un área; en Windows, haz clic en una ventana y la selección se ajustará a ella), una región fija (el mismo área cada vez), la ventana activa (Windows), la pantalla completa o desde el portapapeles. Una lupa muestra el píxel exacto.
- **Grabar** la pantalla o un área como un video MP4 (con el sonido del ordenador si lo activas), pausarlo y reanudarlo, o **Grabar GIF**: la grabación se convierte en un GIF en tu ordenador.
- **Mantener aGoldenCapture fuera de las capturas** (Ajustes → Grabación, desactivado al inicio): al igual que OBS, la ventana permanece abierta pero nunca aparece en capturas de pantalla ni grabaciones, ni siquiera en las capturas o comparticiones de pantalla de otras aplicaciones. Esta versión lo desactiva una vez cuando se abre por primera vez, incluso si lo tenías activado.
- **Herramientas:** elegir un color (copia su código), leer un código QR, texto de la pantalla (reconocimiento de texto propio de Windows, solo Windows).
- **El editor:** recortar, flechas, líneas, cajas, círculos, bolígrafo, rotulador, texto, pasos numerados, desenfoque y pixelado, con capas, deshacer y rehacer. Luego Guardar, Guardar como, Copiar o Fijar (mantiene la imagen por encima de todo).
- **El editor de video / GIF:** cortar una grabación en partes, eliminarlas o reordenarlas, recortar, tamaño, velocidad, invertir, con o sin sonido, y luego guardar una copia en MP4 o GIF (el original nunca se modifica).
- **Historial** lista todo lo capturado en este ordenador, con Borradores para ediciones que guardaste para terminarlas más tarde. **Buscar palabras en mis capturas de pantalla** (Windows, desactivado): el reconocimiento de texto propio de Windows lee cada imagen una vez, en este ordenador, para que la búsqueda del Historial las encuentre por lo que muestran.
- **Captura con desplazamiento (Windows):** elige un área, presiona Iniciar, y la aplicación gira la rueda del ratón sobre ella por sí misma y une las vistas en una sola imagen alta (nunca envía teclas ni clics).
- **Pantalla completa:** todas las pantallas en una sola imagen, o el monitor que elijas (o el que tenga el ratón encima).
- **Grabaciones:** tu micrófono (mezclado con el sonido del ordenador) y tu webcam en una burbuja redonda, ambos desactivados; mueve y redimensiona la zona de grabación.
- **Hacerlo bonito** (un fondo, espacio alrededor, esquinas redondeadas, una sombra, un marco) y **Señalar** (un foco, una lupa) en el editor.
- **Página completa (Brave y otros navegadores Chromium, desactivado):** una extensión del navegador dibuja una página web completa y la entrega a la aplicación. Ajustes → Extensión del navegador (Página completa) → **Permitir que la extensión del navegador entregue páginas a la aplicación** comienza desactivado; al activarlo, la aplicación escribe la extensión en `C:\Users\<you>\aGolden\aGoldenCapture\extension` y escucha solo en este ordenador (`127.0.0.1`, puertos 47613–47616 o uno libre), tomando una imagen solo de la extensión con la clave que la aplicación le dio. Tú la cargas manualmente (brave://extensions → Modo desarrollador → Cargar sin empaquetar).
- **Copia de seguridad (opcional, desactivado):** copias de los ajustes de esta aplicación en los lugares que elijas: una carpeta (las carpetas de OneDrive, Google Drive y Dropbox también funcionan), una unidad USB o WebDAV / Nextcloud (una dirección que escribas). Tus claves se incluyen en una copia solo cuando la bloqueas con una contraseña (AES-256-GCM).
- **Ajustes → Registros:** la aplicación mantiene una lista breve de sus propios errores solo en este ordenador (`Settings\logs\errors.txt`, máximo 512 KB); no se envía nada. **Exportar mis registros** guarda una copia con tu nombre de usuario, el nombre de este ordenador, tu carpeta de inicio, tu correo electrónico y direcciones de internet, y con las claves eliminadas, y la muestra antes de que la guardes.
- **✨ IA (opcional, desactivado: Ajustes → IA/Internet comienza en Desactivado).** En el editor: copiar el texto de una imagen, traducirlo, explicarlo, nombrarlo u **Ocultar información personal** (desenfoca nombres, correos electrónicos, números y rostros que encuentra). Tú eliges quién responde: **Claude** (tu propia clave, `api.anthropic.com`), **OpenRouter** (tu propia clave, `openrouter.ai`; los modelos gratuitos son ejecutados por proveedores que pueden retener lo que envías, y la tarjeta lo indica), **Otro servicio** (cualquier dirección y clave compatibles con OpenAI que escribas) o **En este PC** (Ollama en `127.0.0.1:11434`: nada sale de tu ordenador). Cada tarjeta indica a dónde va y qué se envía.
- **La IA permanece oculta hasta que la quieras.** Ajustes → **Mostrar funciones de IA** comienza desactivado: hasta que lo actives, nada sobre IA se muestra en ninguna parte de la aplicación, todos los ajustes de IA están desactivados y nunca se envía nada a una IA.
- **Nada se activa al principio.** Cada interruptor en Ajustes comienza desactivado y no se configura ningún atajo de teclado: elige los tuyos en Ajustes → Atajos de teclado (por ejemplo `Ctrl+PrintScreen` para una región).
- **A dónde va una captura de pantalla:** con todos los interruptores "Después de una captura de pantalla" desactivados, aparece la ventana de la aplicación y la nueva captura de pantalla está bajo **Más reciente** y en **Historial**, marcada como "no guardada", con un botón **Guardar**. Una que no guardes se elimina cuando la aplicación se cierra; activa **Guardar en la carpeta de capturas** para conservar todas (en la carpeta de capturas: C:\Users\<you>\aGolden\aGoldenCapture\Files).

En Windows 11, si un atajo de teclado `PrintScreen` abre la herramienta de recorte de Windows, Ajustes ofrece ceder la tecla a
aGoldenCapture (desactiva Ajustes → Accesibilidad → Teclado → "Usar la tecla Impr Pant para abrir la captura de pantalla").
**Ajustes → Atajos de teclado → Usar la tecla Impr Pant** (Windows 11, desactivado al principio) lo hace de forma permanente: desactiva la misma
configuración de Windows (con `reg.exe`, en la configuración de tu propia cuenta) y la tecla Impr Pant normal hace lo que elijas
(por defecto, una región). Se conserva el estado anterior de la configuración y se restaura al desactivar el interruptor, y mediante Restablecer y
Desinstalar. Cada vez que cambia esa configuración, se informa a Windows de que los ajustes del teclado han cambiado (el mismo mensaje que envía la
página de Ajustes de Windows, desde el programa auxiliar de la aplicación), por lo que Impr Pant se aplica de inmediato; si la herramienta de Windows
sigue abriéndose (o no vuelve a aparecer), cierra la sesión de Windows y vuelve a iniciarla una vez. Mientras aGoldenCapture no esté en ejecución, Impr Pant
no hace nada. **Abrir la configuración de Windows** debajo de ello abre esa página de los Ajustes de Windows, para que la cambies o la compruebes tú mismo.
**Ajustes → Atajos de teclado → Restablecer las teclas de captura** es para cuando una tecla de captura deja de funcionar: detiene una captura
que se haya quedado atascada (nunca una grabación en curso) y recupera las teclas, sin cerrar la aplicación. La aplicación también hace
esto por sí misma: cuando se pulsa una tecla de captura y una captura lleva atascada 20 segundos (sin selector en pantalla, sin
grabación), se descarta la atascada y comienza la nueva captura; una tecla que no pudo recuperarse
se solicita de nuevo cada 15 segundos. Un selector abierto o una grabación nunca se interrumpe por esto. No se guarda ni se envía nada por ninguno de los dos.
En Linux, algunos escritorios (la mayoría de los de Wayland) no permiten que las aplicaciones tengan atajos de teclado o capturen la pantalla sin pedirlo: usa los
botones de la aplicación, o el icono de la bandeja.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos excepto English fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en English o leerse un poco rígidas. Se aceptan correcciones (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Ajustes → Idioma** lo cambia en cualquier momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito con su propio nombre. Todo el texto está en la propia app (`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Capturar"></a><br><b>Capturar</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Ajustes (todo desactivado, sin atajos de teclado, rutas inventadas)"></a><br><b>Ajustes (todo desactivado, sin atajos de teclado, rutas inventadas)</b></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la aplicación creada a partir de este código, tomadas en un modo de vista previa. Las rutas y archivos mostrados son ficticios (`C:\Users\You\…`).</sub>

## Primer inicio

La primera vez que lo abras (y una vez después de una actualización), una breve **Configuración inicial** recorre cada ajuste, una pantalla a la vez. Nada cambia a menos que lo cambies; **Omitir la configuración inicial** deja todo como está, y Ajustes → Configuración inicial → **Ejecutar la configuración inicial de nuevo** la muestra de nuevo. **Preguntar antes de salir** (Ajustes, desactivado) hace que la X y Salir pregunten primero.

## Las herramientas

Las capturas de pantalla no necesitan nada más. **Grabar GIF** y el **editor de vídeo / GIF** utilizan dos herramientas gratuitas, enumeradas en
**Ajustes → Herramientas** con si se encuentran y para qué sirven:

- **ffmpeg** (necesario para esas dos). En Windows, **Obtenerlo** descarga la compilación de ffmpeg de BtbN
  ([Compilaciones de FFmpeg de BtbN](https://github.com/BtbN/FFmpeg-Builds)). En Linux, instálalo con `sudo apt install ffmpeg`.
- **gifski** (opcional, los GIF con mejor aspecto; sin él, ffmpeg los crea). **Obtenerlo** (Windows y Linux) lo descarga
  de [las versiones de GitHub de gifski](https://github.com/ImageOptim/gifski).

**Obtenerlo** solo funciona cuando lo presionas y solo después de indicar qué archivo, qué tamaño y de dónde. El archivo se comprueba
contra el SHA-256 que GitHub proporciona para él primero, y luego se coloca en la carpeta de herramientas compartida de aGolden (no se instala nada en el sistema).
Las descargas se guardan en una carpeta .downloads dentro de la carpeta de herramientas compartida de aGolden, que se vacía después de cada una. Cada herramienta también tiene un botón de **Su sitio web**.

Las herramientas que obtienes con **Obtenerlo** se guardan en una sola carpeta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Otras aplicaciones de aGolden usan la misma carpeta, por lo que una herramienta que obtuviste en una de ellas es encontrada por las otras: obténla una vez. Se busca primero ahí, luego en el archivo que elegiste, en las carpetas de instalación habituales y en PATH.

¿Ya tienes una herramienta en otro lugar? La aplicación también la encuentra en sus carpetas de instalación habituales (la versión más reciente primero), en las carpetas de winget, Chocolatey y Scoop, y en tu PATH. O presiona **Elegir un archivo…** para apuntar a tu copia (recordado solo en este dispositivo; **Olvidar mi elección** lo deshace). Nunca busca en las carpetas propias de otras aplicaciones. Si falta una herramienta, Grabar GIF y el editor indican cuál, en lugar de fallar.

## No lo ejecutes como administrador

aGoldenCapture no necesita permisos de administrador, y [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ya no ofrece abrirlo como administrador. Si tú mismo lo abres de esa manera (clic derecho → Ejecutar como administrador), **la grabación de un video o un GIF no funciona**: Windows se niega a entregar la pantalla al grabador de un programa que se ejecuta como administrador (una limitación del motor sobre el que se construye la aplicación; las capturas de pantalla no se ven afectadas). La aplicación lo indica cuando ocurre: ciérrala, ábrela de la forma normal y graba de nuevo. Cuando las capturas se ordenan por programa, un programa que se ejecuta como administrador se denomina por su nombre de archivo.

## Instalación

Descarga el archivo más reciente desde [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases):

- **Windows:** `aGoldenCapture.exe` (no hay nada que instalar).
- **Linux:** `aGoldenCapture.AppImage`: permítelo para que se ejecute como un programa (`chmod +x`), y luego inícialo.

La aplicación busca actualizaciones solo cuando lo solicitas (Ajustes → Check for updates), o cada vez que se abre si activas esa opción. Una nueva versión que encuentre se instala solo cuando presionas Actualizar, a menos que actives **Install right away when I press Check for updates** (Ajustes → Updates, desactivado al principio).

El .exe y el AppImage se ejecutan desde cualquier carpeta donde los coloques, y puedes moverlos en cualquier momento: lo que la aplicación guarda está en
su propia carpeta (ver [Where it keeps things](#where-it-keeps-things)), nunca junto a ella.

## Lo que envía por internet

Por sí solo: nada. No se carga nada desde internet al abrirlo (el corrector ortográfico está desactivado). Tus capturas de pantalla y grabaciones nunca salen de tu ordenador. **Texto de la pantalla** utiliza el propio reconocimiento de texto de Windows y **Leer un código QR** utiliza un lector de QR dentro de la aplicación: ambos funcionan solo en tu ordenador y nunca se conectan a internet (un código QR que contiene un enlace solo lo abre si haces clic en su notificación).

- **✨ AI** (solo si eliges uno, añades su clave y lo usas en el editor): la imagen en el editor (reducida) y lo que pediste se envían a la IA que elegiste: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), la dirección que escribiste (Otro servicio) o a ningún lugar fuera de este ordenador (En este PC, `127.0.0.1:11434`). **Test** y **Refresh** solicitan a ese servicio su lista de modelos.
- **Backup to WebDAV / Nextcloud (solo si añades ese lugar):** la copia de los ajustes se envía a la dirección que escribiste, con el nombre de usuario y la contraseña de aplicación que proporcionaste.
- **Full page:** no es internet: con su interruptor activado, la aplicación escucha en `127.0.0.1` para la extensión en tu propio navegador, solo en este ordenador.
- **Obtenerlo** (solo cuando lo presionas y dices que sí): solicita a la página de lanzamientos de GitHub de esa herramienta (api.github.com) la versión más reciente y luego descarga ese único archivo.
- **Check for updates:** solicita a la página de Releases de este repositorio la versión más reciente.
- **Su sitio web:** abre el sitio web de la herramienta en tu navegador, solo cuando haces clic en él.
- **The aGoldenHub card and bar** (Ajustes → aGoldenHub): la tarjeta muestra una de las otras aplicaciones públicas de aGolden, con un enlace a [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (desactivado al principio) añade una barra que recorre estas aplicaciones. Ambas son enlaces simples: no se carga ni se envía nada hasta que hagas clic en uno.

## Dónde guarda las cosas

- **Windows:** todo lo que guarda la aplicación está en una carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenCapture`:
  `Settings` (sus ajustes, la lista de historial, borradores de ediciones incompletas, tus claves de IA si añades alguna, su lista de errores en `logs`, copias de seguridad guardadas en este equipo), `extension` (solo con el interruptor de la página completa activado), `Files` (tus capturas, a menos que elijas otra carpeta en Ajustes → Archivos) y, si la aplicación necesita un programa auxiliar, `bin` (verificado contra su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, por lo que cada cuenta
  en un PC compartido tiene la suya.
- **Linux:** lo mismo, en `~/aGolden/aGoldenCapture`.
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo cuando quieras: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Si vienes de una versión anterior:** sus ajustes se mueven aquí una vez desde `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`);
  la carpeta antigua se elimina solo después de que se verifique la copia. Una carpeta de archivos que una versión anterior usaba y que aún contiene
  archivos sigue usándose (nada se mueve por sí solo). **Ajustes → Archivos** entonces muestra esa carpeta como *(predeterminado anterior, aún
  en uso)* con un botón **Mover a la carpeta de aGolden**: pregunta si quieres mover las capturas que la aplicación guardó allí
  (**Moverlas** / **Dejarlas donde están**; lo demás en esa carpeta se queda), y las nuevas capturas luego van a `Files`.
- **Las claves (tus claves de IA) se guardan cifradas:** en Windows con la protección propia de Windows para tu cuenta (DPAPI), en Linux en el
  almacén de claves del sistema (sin almacén de claves: solo mientras la aplicación está en ejecución, por lo que la vuelves a introducir la próxima vez).
  Una que una versión anterior guardó en texto plano se cifra la primera vez que se lee.

**Ajustes → Archivos → Cambiar…** elige otra carpeta; **Usar el predeterminado** vuelve atrás. Cuando lo cambias, la aplicación pregunta si quieres mover lo que ya está guardado: solo las capturas que guardó allí (las de su Historial) se mueven; lo demás en esa carpeta se queda, y si no hay nada propio, no se pregunta nada. Ajustes → **Carpeta de esta aplicación** → **Abrir** muestra dónde está la propia aplicación.

## Qué escribe en tu equipo

Mientras la app está en ejecución, busca aproximadamente dos veces por segundo dos pequeños archivos de notas en su propia carpeta `Ajustes`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la app, o por una segunda copia de esta app cuando eliges su **Forzar cierre** (la copia abierta entonces se cierra de la forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la app allí mientras ya está abierta (pasa al frente). La app elimina la nota y no lee nada de ella; también elimina una nota residual al iniciar. Nada se envía a internet.

Tus capturas en C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux: ~/aGolden/aGoldenCapture/Files; o la carpeta que elijas; capturas de pantalla solo cuando **Mantenerlas en la carpeta de capturas** está activado); en su carpeta `Ajustes`: sus ajustes, la lista de historial, borradores de ediciones incompletas, tus claves de IA (solo si agregas alguna), su lista de errores (`logs\errors.txt`) y la ubicación de las herramientas que elegiste con Elegir un archivo…; mientras se crea un GIF o una edición, una carpeta temporal propia, eliminada al terminar; descargas de herramientas en una carpeta .downloads dentro de la carpeta compartida de herramientas aGolden (vacía después de cada una).

**Cambios en Windows (Windows 11, solo con Ajustes → Atajos de teclado → Usar la tecla Impr Pant activado):** un valor en los ajustes de tu propia cuenta, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, establecido en 0 con el propio `reg.exe` de Windows. Lo que era antes se conserva y se restaura cuando desactivas el interruptor, y mediante Restablecer y Desinstalar. Si eliminas la app manualmente mientras el interruptor está activado, desactívalo primero o restablece ese valor tú mismo (Ajustes de Windows → Accesibilidad → Teclado → *Usar la tecla Impr Pant para abrir la captura de pantalla*).

**Programas que inicia (nuevos):** `reg.exe` (solo para ese interruptor: lee, establece o elimina ese único valor). Su propio asistente también le informa a Windows que ese ajuste cambió, para que la tecla Impr Pant siga de inmediato.

## Pop-ups and command windows

Cada pregunta y mensaje es un pop-up propio de la app, con su propio aspecto. Una ventana de comandos solo aparece en dos casos, y un pop-up dentro de la app lo indica primero, junto con lo que hace: mientras se instala una actualización (**Update to v…**, **Force update**, o **Install right away when I press Check for updates**: el propio símbolo del sistema de Windows espera a que la app se cierre, coloca la nueva versión en lugar del antiguo .exe, vuelve a abrir la app y se cierra por sí mismo), y para **Reset the app** / **Uninstall** en la Danger zone (termina el trabajo una vez que la app se ha cerrado).

**Force close** (ofrecido cuando abres una segunda copia mientras ya hay una abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, un pop-up lo indica y pregunta primero. Solo después de **Yes**, la app inicia Windows PowerShell una vez, sin ventana, para solicitar a Windows permisos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo como está.

La pregunta **Quit …?** (mostrada cuando **Ask before quitting** está activado) tiene una casilla **Don't ask again**: marcarla y presionar **Quit** desactiva **Ask before quitting**, y Ajustes lo vuelve a activar. Ningún otro pop-up tiene una casilla así; la Danger zone y cualquier cosa que mueva o elimine archivos pregunta cada vez.

## Compruébalo tú mismo

- **El código:** todo lo que ejecuta la app está en este repositorio (`desktop/` y `web/`).
- **Compilado por GitHub:** cada versión se genera mediante GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub (Windows y Linux); nada se sube manualmente. Cada versión indica el commit y enlaza a la compilación exacta.
- **Atestaciones firmadas:** GitHub firma un registro de qué compilación generó cada archivo. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 y VirusTotal:** cada versión lista el SHA-256 de cada archivo y enlaza su análisis en VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registros:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.

## Eliminarlo

> ⚠️ **Reset the app** y **Uninstall** no se pueden deshacer: eliminan tu historial de capturas, los borradores de ediciones incompletas y sus ajustes, junto con tu clave de API de Claude. **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo.

**Desde la app:** Ajustes → **Danger zone** (rojo oscuro, plegado hasta que lo abras). Presiona un botón 3 veces, luego la app
pregunta una vez más y muestra exactamente qué se va y qué se queda; no sucede nada a menos que digas Sí.

- **Reset the app** vacía su carpeta `Settings` y la abre de nuevo.
- **Uninstall** elimina sus carpetas `Settings` y `bin`, sus accesos directos y el inicio con Windows (Linux: al iniciar sesión), luego te dice
  dónde está el .exe (se elimina también solo cuando está dentro de la carpeta de la app; de lo contrario, elimínalo tú mismo).
  **Las capturas que guardaste permanecen**, a menos que marques **Also delete my saved files (N files, X MB)** (desmarcado al principio). Una carpeta que
  elegiste tú mismo siempre permanece. La carpeta de la app se elimina solo si no queda nada en ella.
- Ambos primero restauran el ajuste de Windows *Use the Print screen key to open screen capture* si la app lo cambió.

**Manualmente:**

**Windows:** Ciérrala (también desde la bandeja) y elimina `aGoldenCapture.exe` donde lo hayas puesto, luego `C:\Users\<you>\aGolden\aGoldenCapture`
(su carpeta `Archivos` contiene lo que guardaste: consérvala si la quieres). Si activaste *Start with Windows*, desactívalo primero. Si activaste *Usar la tecla Impr Pant*, desactívalo primero también. Las herramientas que obtuviste con *Obtenerlo* están en `%LOCALAPPDATA%\aGolden tools` (otras apps de aGolden las usan también: elimínalas solo si ninguna las necesita).

**Linux:** Ciérrala (también desde la bandeja) y elimina `aGoldenCapture.AppImage`, luego `~/aGolden/aGoldenCapture`. Si activaste *Start when I sign in*,
desactívalo primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en tu anillo de claves del sistema permanece allí hasta que la elimines
con la app de anillo de claves de tu escritorio. Las herramientas están en `~/.local/share/aGolden tools`.

## Licencias

ffmpeg y gifski no forman parte de la aplicación: los obtienes tú mismo, de sus propios creadores, bajo sus propias licencias
(ffmpeg: GPL en las compilaciones de BtbN; gifski: AGPL-3.0). El archivo de licencia de una herramienta se guarda junto a ella en la carpeta de la aplicación cuando su
descarga lo incluye.

## Qué cambió

Ver [CHANGELOG.md](CHANGELOG.md). En la app: **Ajustes → Proponer una idea o informar de un error** (abre esta página; la app no envía nada).

## Licencia

MIT, ver [LICENSE](LICENSE) (ffmpeg y gifski tienen las suyas propias, arriba). Un proyecto de ocio, proporcionado tal cual, sin garantía.
