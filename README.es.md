<!-- source-sha256: 4652ab602d19bf42b8f23ee36101dcc3a56f16f9e0b5f3689e1a5c722e642231 -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

# aGoldenCapture

Capturas de pantalla, grabaciones de pantalla y un editor, al estilo de ShareX. Para Windows y Linux. Todo permanece en tu
ordenador: nada se sube.

- **Capturar:** una región (arrastra un área; en Windows, haz clic en una ventana y la selección se ajusta a ella), una región definida (la misma área cada vez), la ventana activa (Windows), la pantalla completa o desde el portapapeles. Una lupa muestra el píxel exacto.
- **Grabar** la pantalla o un área como un video MP4 (con el sonido del ordenador si lo activas), pausar y reanudar, o **Grabar GIF**: la grabación se convierte en un GIF en tu ordenador.
- **Mantén aGoldenCapture fuera de las capturas** (Configuración → Grabación, desactivado por defecto): como OBS, la ventana permanece abierta pero nunca aparece en capturas de pantalla o grabaciones, ni tampoco en capturas o comparticiones de pantalla de otras aplicaciones. Esta versión lo desactiva una vez cuando se abre por primera vez, incluso si lo tenías activado.
- **Herramientas:** elige un color (copia su código), lee un código QR, texto de la pantalla (reconocimiento de texto propio de Windows, solo Windows).
- **El editor:** recortar, flechas, líneas, cuadros, círculos, bolígrafo, resaltador, texto, pasos numerados, desenfoque y pixelar, con capas, deshacer y rehacer. Luego Guardar, Guardar como, Copiar o Fijar (lo mantiene en la parte superior de todo).
- **El editor de video / GIF:** corta una grabación en partes, elimina o reordénalas, recorta, cambia el tamaño, la velocidad, invierte, con o sin sonido, luego guarda una copia MP4 o GIF (el original nunca se modifica).
- **Historial** lista todo lo capturado en este ordenador, con Borradores para las ediciones que guardaste para terminar más tarde.
- **✨ Claude** (opcional, desactivado: Configuración → Claude, con tu propia clave API de Claude): en el editor, copia el texto de una imagen, tradúcelo, explícalo, nómbralo o **Oculta información personal** (desenfoca nombres, correos electrónicos, números y rostros que encuentre). Pagas a Anthropic por ello, por cada solicitud.
- **La IA permanece fuera de la vista hasta que la quieras.** Configuración → **Mostrar funciones de IA** comienza desactivado: hasta que lo actives, nada relacionado con la IA se muestra en ningún lugar de la aplicación, cada configuración de IA está desactivada y nada se envía a una IA.
- **Nada está activado al principio.** Cada interruptor en Configuración comienza desactivado y no se establece ninguna tecla de acceso directo: elige las tuyas en Configuración → Teclas de acceso directo (por ejemplo, `Ctrl+PrintScreen` para una región).
- **Dónde va una captura de pantalla:** con cada interruptor de "Después de una captura de pantalla" desactivado, aparece la ventana de la aplicación y la nueva captura de pantalla está en **Últimas** y en **Historial**, marcada como "no guardada", con un botón **Guardar**. Una que no guardes se elimina cuando cierras la aplicación; activa **Mantenerla en la carpeta de capturas** para guardar cada una (en la carpeta de capturas: C:\Users\<you>\aGolden\aGoldenCapture\Files).

On Windows 11, si una tecla de acceso rápido `PrintScreen` abre la Herramienta de Recortes de Windows, la Configuración ofrece transferir la tecla a
aGoldenCapture (desactiva Configuración → Accesibilidad → Teclado → "Usar la tecla Impr Pant para abrir la captura de pantalla").
**Configuración → Teclas de acceso rápido → Adueñarse de la tecla Impr Pant** (Windows 11, desactivada por defecto) lo hace de forma definitiva: desactiva la misma
configuración de Windows (con `reg.exe`, en la configuración de tu propia cuenta) y la tecla Impr Pant hace lo que elijas
(una región por defecto). El estado original de la configuración se guarda y se restaura cuando desactivas el interruptor, y al Restablecer y
Desinstalar. Cada vez que cambia esta configuración, se le indica a Windows que la configuración del teclado ha cambiado (el mismo mensaje que envía la propia página de Configuración de Windows, desde el programa auxiliar de la app), por lo que Impr Pant se aplica inmediatamente; si la herramienta de Windows sigue
abriéndose (o no vuelve a aparecer), cierra sesión en Windows y vuelve a iniciarla. Mientras aGoldenCapture no se esté ejecutando, Impr Pant
no hace nada. **Abrir la configuración de Windows** debajo de ella abre esa página de la Configuración de Windows, para cambiarla o comprobarla tú mismo.
**Configuración → Teclas de acceso rápido → Restablecer las teclas de captura** es para cuando una tecla de captura deja de funcionar: detiene una captura
que se ha bloqueado (nunca una grabación en curso) y recupera las teclas, sin cerrar la app. La app también lo hace
por sí sola: cuando se pulsa una tecla de captura y una captura se ha bloqueado durante 20 segundos (sin selector en pantalla, sin
grabación), la que está bloqueada se descarta y comienza la nueva captura; una tecla que no pudo tomar se
solicita de nuevo cada 15 segundos. Un selector abierto o una grabación nunca se interrumpen por esto. No se guarda ni se envía nada por ninguna de las dos.
En Linux, algunos escritorios (la mayoría de Wayland) no permiten que las apps tengan teclas de acceso rápido o capturen la pantalla sin preguntar: usa los
botones de la app o el icono de la bandeja del sistema.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos excepto el inglés fueron traducidos con un modelo de IA local y luego revisados: algunas líneas pueden permanecer en inglés o leerse un poco rígidas. Las correcciones son bienvenidas (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Configuración → Idioma** lo cambia en cualquier
momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito en su propio nombre. Todo el texto está en la propia app
(`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Capture"></a><br><b>Capture</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Settings (everything off, no hotkeys, made-up paths)"></a><br><b>Settings (everything off, no hotkeys, made-up paths)</b></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la aplicación creada a partir de este código, tomadas en modo de vista previa. Las rutas y los archivos mostrados son inventados (`C:\Users\You\…`).</sub>

## Primer inicio

La primera vez que lo abras (y una vez después de una actualización), un breve **Asistente de inicio** recorre cada configuración, una pantalla a la vez. Nada cambia a menos que lo cambies tú; **Omitir el asistente de inicio** deja todo como está, y Settings → Asistente de inicio → **Ejecutar el asistente de inicio de nuevo** lo muestra de nuevo. **Preguntar antes de salir** (Settings, desactivado) hace que el X y Salir pregunten primero.

## Las herramientas

Las capturas de pantalla no necesitan nada más. **Grabar GIF** y el **editor de vídeo / GIF** utilizan dos herramientas gratuitas, que se enumeran en
**Settings → Herramientas** con si se encuentran y para qué sirven:

- **ffmpeg** (necesario para ambos). En Windows, **Obtenerlo** descarga la compilación de ffmpeg de BtbN
  ([Compilaciones de FFmpeg de BtbN](https://github.com/BtbN/FFmpeg-Builds)). En Linux, instálalo con `sudo apt install ffmpeg`.
- **gifski** (opcional, los GIFs de mejor aspecto; sin él, ffmpeg los crea). **Obtenerlo** (Windows y Linux) lo descarga de
  [lanzamientos de GitHub de gifski](https://github.com/ImageOptim/gifski).

Obtenerlo solo funciona cuando lo presionas, y solo después de indicar qué archivo, qué tamaño y de dónde. El archivo se comprueba
con el SHA-256 que GitHub proporciona para él primero, y luego se coloca en la carpeta de herramientas aGolden compartida (no se instala nada en el sistema).
Las descargas van a una carpeta .downloads dentro de la carpeta de herramientas aGolden compartida, que se vacía después de cada una. Cada herramienta también tiene un botón **Su sitio web**.

Las herramientas que obtienes con **Obtenerlo** se guardan en una sola carpeta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Otras aplicaciones de aGolden usan la misma carpeta, por lo que una herramienta que obtuviste en una de ellas la encontrarán las demás: obténla una vez. Se busca primero en ella, luego en el archivo que elegiste, las carpetas de instalación habituales y PATH.

¿Ya tienes una herramienta en otro lugar? La aplicación también la encuentra en sus carpetas de instalación habituales (primero la versión más reciente), en las carpetas de winget, Chocolatey y Scoop, y en tu PATH. O presiona **Elegir archivo…** para indicar tu copia (recordada solo en este dispositivo; **Olvidar mi elección** la deshace). Nunca busca en las carpetas propias de otras aplicaciones. Si falta una herramienta, Record GIF y el editor indican cuál, en lugar de fallar.

## No lo ejecutes como administrador

aGoldenCapture no necesita derechos de administrador, y [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ya no ofrece abrirlo como administrador. Si lo abres
de esa manera tú mismo (clic derecho → Ejecutar como administrador), **grabar un video o un GIF no funciona**: Windows se niega
a entregar la pantalla al grabador de un programa que se ejecuta como administrador (una limitación del motor en el que está construida la aplicación; las capturas de pantalla no se ven afectadas). La aplicación te lo indica cuando sucede: ciérrala, ábrela de la manera normal y graba de nuevo.
Cuando las capturas se ordenan por programa, un programa que se ejecuta como administrador se nombra por su nombre de archivo.

## Instalar

Descarga el archivo más reciente de [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases):

- **Windows:** `aGoldenCapture.exe` (no requiere instalación).
- **Linux:** `aGoldenCapture.AppImage`: permite que se ejecute como un programa (`chmod +x`), luego inícialo.

La aplicación solo comprueba si hay actualizaciones cuando le pides (Configuración → Buscar actualizaciones), o cada vez que se abre si activas esa opción. Una nueva versión que encuentre solo se instala cuando presionas Actualizar, a menos que actives **Instalar inmediatamente cuando presione Buscar actualizaciones** (Configuración → Actualizaciones, desactivado por defecto).

El .exe y el AppImage se ejecutan desde cualquier carpeta que los pongas, y puedes moverlos en cualquier momento: lo que la aplicación guarda está en
su propia carpeta (ver [Dónde guarda las cosas](#where-it-keeps-things)), nunca junto a ella.

## Lo que envía a través de internet

Por sí sola: nada. Nada se carga de internet cuando se abre (el corrector ortográfico está desactivado). Tus capturas de pantalla y
grabaciones nunca abandonan tu computadora. **Texto de la pantalla** utiliza el reconocimiento de texto propio de Windows y **Leer un código QR**
usa un lector de códigos QR dentro de la app: ambos funcionan solo en tu computadora y nunca se conectan (un código QR que contenga un enlace solo
lo abre si haces clic en su notificación).

- **✨ Claude** (solo si lo activas, agregas tu clave y lo usas en el editor): la imagen en el editor (reducida) y lo que pediste se envían a la API de Anthropic con tu clave.
- **Obtenerlo** (solo cuando lo presionas y dices que sí): solicita a la página de lanzamientos de GitHub de esa herramienta (api.github.com) la versión más reciente, y luego descarga ese archivo.
- **Buscar actualizaciones:** solicita a la página de Lanzamientos de este repositorio la versión más reciente.
- **Su sitio web:** abre el sitio web de la herramienta en tu navegador, solo cuando haces clic en él.
- **La tarjeta y la barra de aGoldenHub** (Configuración → aGoldenHub): la tarjeta muestra una de las otras apps públicas de aGolden, con un enlace a [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar la barra de aGoldenHub en la parte inferior de la app** (desactivada por defecto) agrega una barra que recorre todas ellas. Ambos son
  simples enlaces: nada se carga ni se envía hasta que hagas clic en uno.

## Dónde guarda las cosas

- **Windows:** todo lo que la app guarda está en una carpeta de tu cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenCapture`:
  `Settings` (su configuración, la lista de historial, borradores de ediciones incompletas, tu clave API de Claude si añades una), `Files` (tus capturas, a menos que elijas otra carpeta en Configuración → Archivos) y, si la app necesita un programa auxiliar, `bin` (verificada con su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, así que cada cuenta
  en un PC compartido tiene la suya propia.
- **Linux:** lo mismo, en `~/aGolden/aGoldenCapture`.
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo en cualquier momento: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Migrando desde una versión anterior:** su configuración se mueve aquí una vez desde `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`);
  la carpeta antigua se elimina solo después de verificar la copia. Una carpeta de archivos que una versión anterior usaba y que todavía contiene
  archivos sigue siendo utilizada (nada se mueve por sí solo). **Configuración → Archivos** entonces muestra esa carpeta como *(valor predeterminado anterior, todavía
  en uso)* con un botón **Mover a la carpeta de aGolden**: pregunta si quieres mover las capturas que la app guardó allí
  (**Moverlas** / **Dejarlas donde están**; cualquier otra cosa en esa carpeta permanece), y las nuevas capturas luego van a `Files`.
- **Las claves (tu clave API de Claude) se guardan cifradas:** en Windows con la protección propia de Windows para tu cuenta (DPAPI), en Linux en el
  anillo de claves del sistema (sin anillo de claves: solo mientras la app se ejecuta, por lo que la ingresas nuevamente la próxima vez).
  Una que una versión anterior guardaba en texto plano se cifra la primera vez que se lee.

**Configuración → Archivos → Cambiar…** elige otra carpeta; **Usar el valor predeterminado** vuelve atrás. Cuando la cambias, la app pregunta si quieres mover lo que ya está guardado: solo las capturas que guardó allí (las que están en su Historial) se mueven; cualquier otra cosa en esa carpeta permanece, y si no hay nada propio, no se pregunta nada. Configuración → **Carpeta de esta app** → **Abrir** muestra dónde está la app en sí.

## Lo que escribe en tu computadora

Mientras la app se ejecuta, busca aproximadamente dos veces por segundo dos pequeños archivos de nota en su propia carpeta `Settings`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la app, o por una segunda copia de esta app cuando eliges su **Cerrar forzadamente** (la copia abierta entonces se cierra de forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la app allí mientras ya está abierta (aparece en primer plano). La app borra la nota y no lee nada de ella; también borra uno sobrante cuando se inicia. Nada se envía en línea.

Tus capturas en C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux: ~/aGolden/aGoldenCapture/Files; o la carpeta que elijas; capturas de pantalla solo cuando **Mantener en la carpeta de capturas** está activado); en su carpeta `Settings`: su configuración, la lista de historial, borradores de ediciones incompletas, tu clave API de Claude (solo si agregas una), y dónde están las herramientas que elegiste con Elegir archivo…; mientras se crea un GIF o una edición, una carpeta temporal propia, borrada cuando termina; descargas de herramientas en una carpeta .downloads dentro de la carpeta de herramientas aGolden compartida (vaciada después de cada una).

**Cambios en Windows (Windows 11, solo con Configuración → Atajos → Tomar el control de la tecla Impr Pant):** un valor en la configuración de tu propia cuenta, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, establecido en 0 con el propio `reg.exe` de Windows. Lo que era antes se guarda y se restaura cuando apagas el interruptor, y con Restablecer y Desinstalar. Si eliminas la app manualmente mientras el interruptor está encendido, apágalo primero o restablece ese valor tú mismo (Configuración de Windows → Accesibilidad → Teclado → *Usar la tecla Impr Pant para abrir la captura de pantalla*).

**Programas que inicia (nuevos):** `reg.exe` (solo para ese interruptor: lee, establece o elimina ese valor). Su propio asistente también le dice a Windows que la configuración ha cambiado, por lo que Impr Pant se ejecuta inmediatamente.

## Ventanas emergentes y ventanas de comandos

Cada pregunta y mensaje es una ventana emergente propia de la app, con su propia apariencia. Una ventana de comandos solo aparece en dos casos, y una ventana emergente dentro de la app lo indica primero, junto con lo que hace: durante la instalación de una actualización (**Actualizar a v…**, **Forzar actualización** o **Instalar inmediatamente al pulsar Comprobar actualizaciones**: el símbolo del sistema propio de Windows espera a que la app se cierre, coloca la nueva versión en lugar del .exe antiguo, abre la app de nuevo y se cierra a sí mismo), y para **Restablecer la app** / **Desinstalar** en la Zona de peligro (termina el trabajo una vez que la app se ha cerrado).

**Cerrar forzadamente** (ofrecido al abrir una segunda copia mientras una ya está abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, aparece una ventana emergente que lo indica y pregunta primero. Solo después de **Sí** la app inicia Windows PowerShell una vez, sin ventana, para pedir a Windows derechos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo como está.

La pregunta **¿Salir…?** (mostrada cuando **Preguntar antes de salir** está activada) tiene una casilla **No volver a preguntar**: marcarla y pulsar **Salir** desactiva **Preguntar antes de salir**, y Configuración la vuelve a activar. Ninguna otra ventana emergente tiene dicha casilla; la Zona de peligro y cualquier cosa que mueva o elimine archivos pregunta cada vez.

## Compruébalo tú mismo

- **The code:** todo el código que ejecuta la app está en este repositorio (`desktop/` y `web/`).
- **Built by GitHub:** cada lanzamiento se crea con GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub (Windows y Linux); nada se sube manualmente. Cada lanzamiento nombra el commit y enlaza al build exacto.
- **Signed attestations:** GitHub firma un registro de qué build creó cada archivo. Con el [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 y VirusTotal:** cada lanzamiento lista el SHA-256 de cada archivo y enlaza a su escaneo de VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registro:** la aplicación no tiene dirección a la que enviar registros o informes.

## Eliminándola

> ⚠️ **Restablecer la aplicación** y **Desinstalar** no se pueden deshacer: borran tu historial de capturas, borradores de ediciones incompletas y su configuración, junto con tu clave API de Claude. **Los archivos que guardaste permanecen** a menos que marques la casilla a continuación.

**Desde la aplicación:** Configuración → **Zona de peligro** (rojo oscuro, plegada hasta que la abras). Pulsa un botón 3 veces, luego la aplicación
pregunta una vez más y muestra exactamente qué se va y qué permanece; nada ocurre a menos que digas Sí.

- **Restablecer la aplicación** vacía su carpeta `Settings` y la abre de nuevo.
- **Desinstalar** elimina sus carpetas `Settings` y `bin`, sus accesos directos y al inicio con Windows (Linux: al iniciar sesión), luego te
  indica dónde está el .exe (también se elimina solo si está dentro de la carpeta de la aplicación; de lo contrario, elimínalo tú mismo).
  **Las capturas que guardaste permanecen**, a menos que marques **También eliminar mis archivos guardados (N archivos, X MB)** (desmarcada por defecto). Una carpeta que
  elegiste siempre permanece. La carpeta de la aplicación solo se elimina si no queda nada en ella.
- Ambas primero restauran la configuración de Windows *Usar la tecla Impr Pant para abrir la captura de pantalla* si la aplicación la cambió.

**A mano:**

**Windows:** Cierra la aplicación (también desde la bandeja del sistema) y elimina `aGoldenCapture.exe` donde la hayas puesto, luego `C:\Users\<tu>\aGolden\aGoldenCapture`
(su carpeta `Files` contiene lo que guardaste: consérvala si la quieres). Si activaste *Iniciar con Windows*, desactívala primero. Si activaste *Tomar el control de la tecla Impr Pant*, desactívala primero también. Las herramientas que obtuviste con *Obtenerla* están en `%LOCALAPPDATA%\aGolden tools` (otras aplicaciones aGolden también las usan: elimínala solo si ninguna las necesita).

**Linux:** Cierra la aplicación (también desde la bandeja del sistema) y elimina `aGoldenCapture.AppImage`, luego `~/aGolden/aGoldenCapture`. Si activaste *Iniciar al iniciar sesión*,
desactívala primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en tu llavero del sistema permanece allí hasta que la elimines
con la aplicación de llavero de tu escritorio. Las herramientas están en `~/.local/share/aGolden tools`.

## Licencias

ffmpeg y gifski no forman parte de la aplicación: los obtienes tú mismo, de sus propios creadores, bajo sus propias licencias
(ffmpeg: GPL en las compilaciones de BtbN; gifski: AGPL-3.0). El archivo de licencia de una herramienta se guarda junto a ella en la carpeta de la aplicación cuando su
descarga tiene uno.

## ¿Qué cambió

Consulta [CHANGELOG.md](CHANGELOG.md).

## Licencia

MIT, ver [LICENSE](LICENSE) (ffmpeg y gifski tienen las suyas, arriba). Un proyecto personal, proporcionado tal cual, sin garantía.
