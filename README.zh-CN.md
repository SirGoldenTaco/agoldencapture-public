<!-- source-sha256: 4652ab602d19bf42b8f23ee36101dcc3a56f16f9e0b5f3689e1a5c722e642231 -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

# aGoldenCapture

类似于 ShareX 的截图、屏幕录制和编辑器，适用于 Windows 和 Linux。所有内容均保存在您的
计算机上：没有任何内容会被上传。

- **捕获：** 区域（拖动选择区域；在 Windows 上，单击窗口并使其选择区域与之对齐）、固定区域（每次选择相同的区域）、活动窗口（Windows）、全屏或剪贴板。 放大镜显示精确像素。
- **录制** 屏幕或区域为 MP4 视频（如果开启，则包含电脑声音），暂停和恢复，或 **录制 GIF**：录制内容将保存为电脑上的 GIF 文件。
- **保持 aGoldenCapture 不出现在捕获中**（设置 → 录制，默认关闭）：类似于 OBS，窗口保持打开状态，但从不出现在截图或录制中，也不出现在其他应用程序的捕获或屏幕共享中。此版本在首次打开时将其关闭，即使您之前已将其开启。
- **工具：** 选择颜色（复制其代码）、读取二维码、屏幕文本（仅 Windows 的文本识别，仅限 Windows）。
- **编辑器：** 裁剪、箭头、线条、框、圆形、笔、荧光笔、文本、编号步骤、模糊和像素化，具有图层、撤销和重做功能。 然后保存、另存为、复制或置顶（使其始终显示在最上层）。
- **视频 / GIF 编辑器：** 将录制内容剪辑成片段，删除或重新排序，裁剪、调整大小、速度、反转，带或不带声音，然后保存 MP4 或 GIF 副本（原始文件永不更改）。
- **历史记录** 列出此电脑上捕获的所有内容，并提供草稿以进行编辑，以便稍后完成。
- **✨ Claude**（可选，默认关闭：设置 → Claude，使用您自己的 Claude API 密钥）：在编辑器中，复制图片中的文本，翻译、解释、命名它，或 **隐藏个人信息**（模糊姓名、电子邮件、数字和人脸）。 您需要向 Anthropic 支付每次请求的费用。
- **AI 在您需要时才出现。** 设置 → **显示 AI 功能** 默认关闭：除非您开启它，否则应用程序中的任何位置都不会显示有关 AI 的信息，每个 AI 设置都处于关闭状态，并且任何内容都不会发送到 AI。
- **最初没有任何内容处于开启状态。** 设置中的每个开关默认关闭，并且未设置任何热键：在设置 → 热键中选择您自己的热键（例如 `Ctrl+PrintScreen` 用于区域）。
- **截图保存位置：** 在所有“截图后”开关关闭的情况下，应用程序窗口将弹出，新的截图将显示在 **最新** 和 **历史记录** 中，标记为“未保存”，并带有 **保存** 按钮。 如果您没有保存，则在关闭应用程序时会删除它；开启 **将其保存在捕获文件夹中** 以保存所有内容（在捕获文件夹中：C:\Users\<you>\aGolden\aGoldenCapture\Files）。

On Windows 11, 如果 `PrintScreen` 热键打开 Windows 自带的截图工具，设置会提供将该键交给
aGoldenCapture 的选项（关闭 设置 → 辅助功能 → 键盘 → “使用 Print Screen 键打开屏幕截图”）。
**设置 → 热键 → 接管 Print Screen 键** (Windows 11, 默认关闭) 可以永久解决这个问题：它会关闭相同的
Windows 设置（使用 `reg.exe`，在您自己的账户设置中）并使纯粹的 Print Screen 键执行您选择的操作
（默认情况下是区域截图）。该设置会被保存并在您关闭开关、重置和卸载时恢复。每次更改该设置时，Windows 会收到键盘设置已更改的通知（与 Windows
自己的设置页面发送的消息相同，来自应用的辅助程序），因此 Print Screen 会立即生效；如果 Windows 的工具仍然
打开（或未恢复），请退出 Windows 并重新登录。当 aGoldenCapture 未运行时，Print Screen
没有任何作用。**打开 Windows 设置** 会打开 Windows 设置的该页面，以便您手动翻转或检查它。
**设置 → 热键 → 重置捕获键** 用于当捕获键不再起作用时：它会停止卡住的捕获（绝不会是正在进行的录制），并重新获取键，而无需关闭应用程序。该应用程序也会
自行执行此操作：当按下捕获键且捕获卡住 20 秒（屏幕上没有选择器，没有录制），卡住的捕获将被放弃并启动新的捕获；它无法获取的键
每 15 秒钟会再次请求。打开的选择器或正在进行的录制永远不会被此操作中断。两者都不会保存或发送任何内容。
On Linux, 一些桌面环境（大多数 Wayland 环境）不允许应用程序使用热键或在不询问的情况下截取屏幕：请使用应用程序中的按钮或托盘图标。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：英语、法语、西班牙语、德语、葡萄牙语 (巴西)、意大利语、荷兰语、波兰语、俄语、
乌克兰语、土耳其语、日语、韩语、简体中文和繁體中文。除了英语之外，所有语言都是使用本地 AI 模型翻译的，然后
进行了检查：少数几行可能仍然是英文，或者读起来可能有些生硬。欢迎提交更正（打开 issue）。

该应用会以您设备的语言打开（如果设备有），否则以英文打开。**设置 → 语言** 可以随时更改它：一个可以折叠的菜单，带有搜索框，每种语言都以其自身名称书写。所有文本都在应用本身中 (`web/lang/`)：没有任何内容在线翻译，也没有任何内容被下载。

## 特别感谢

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人类大脑，测试与想法
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人类大脑，测试与想法
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人类大脑，测试与想法
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人类大脑，测试与想法

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Capture"></a><br><b>Capture</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Settings (everything off, no hotkeys, made-up paths)"></a><br><b>设置（全部关闭，无热键，虚构路径）</b></td></tr>
</table>

<sub>截图是使用此代码制作的应用自身界面，在预览模式下拍摄。显示的路径和文件是虚构的（`C:\Users\You\…`）。</sub>

## 首次启动

首次打开 (以及更新后的一次)，一个简短的 **开始设置** 将逐屏浏览每个设置。除非您更改它，否则没有任何更改；**跳过开始设置** 会保持所有设置不变，而 设置 → 开始设置 → **重新运行开始设置** 会再次显示它。**退出前询问** (设置，关闭) 会使关闭按钮和退出选项首先询问。

## 工具

Screenshots need nothing more. **Record GIF** 和 **video / GIF editor** 使用两个免费工具，列在
**Settings → Tools** 中，显示是否找到以及用途：

- **ffmpeg** (这两个工具需要它)。在 Windows 上，**Get it** 下载 BtbN 的 ffmpeg 构建
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds))。在 Linux 上，使用 `sudo apt install ffmpeg` 安装。
- **gifski** (可选，制作效果最好的 GIF；如果没有它，ffmpeg 会制作 GIF)。**Get it** (Windows 和 Linux) 从 [gifski's GitHub releases](https://github.com/ImageOptim/gifski) 下载它。

“Get it” 仅在您按下它时工作，并且仅在您指定文件、大小和来源之后。该文件首先会与 GitHub 提供的 SHA-256 值进行检查，然后放入共享的 aGolden 工具文件夹（未在系统中安装任何内容）。
下载会进入共享 aGolden 工具文件夹内的 .downloads 文件夹，每次下载后都会清空。每个工具还有一个 **Its website** 按钮。

通过 **Get it** 获取的工具保存在一个文件夹中，`%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`)。其他 aGolden 应用程序使用相同的文件夹，因此在一个应用程序中获取的工具会被其他应用程序找到：只需获取一次。它首先在那个文件夹中查找，然后是您选择的文件、常规安装文件夹和 PATH。

已经有其他地方的工具了吗？该应用程序还会在其常规安装文件夹（从最新版本开始）、winget、Chocolatey 和 Scoop 的文件夹以及您的 PATH 中找到它。或者按 **Choose a file…** 指向您的副本（仅在此设备上记住；**Forget my choice** 取消它）。它绝不会查看其他应用程序自己的文件夹。如果缺少工具，Record GIF 和编辑器会说明缺少哪个工具，而不是失败。

## 不要以管理员身份运行

aGoldenCapture 不需要管理员权限，[aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 也不再提供以管理员身份打开它的选项。 如果您自行以这种方式打开它（右键单击 → 以管理员身份运行），**录制视频或 GIF 将无法工作**：Windows 不允许将屏幕交给以管理员身份运行的程序的录制器（这是该应用程序构建所使用的引擎的限制；截图不受影响）。 如果发生这种情况，应用程序会提示您：关闭它，以正常方式打开它，然后再次录制。
当捕获按程序排序时，以管理员身份运行的程序将以其文件名命名。

## Install

从 [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases) 下载最新文件：

- **Windows:** `aGoldenCapture.exe`（无需安装）。
- **Linux:** `aGoldenCapture.AppImage`：允许它作为程序运行（`chmod +x`），然后启动它。

该应用仅在你请求时（设置 → 检查更新），或如果你开启了该选项，每次打开时检查更新。找到新版本时，只有在你按下“更新”按钮后才会安装，除非你开启了**立即安装当我按下检查更新时**（设置 → 更新，默认关闭）。

.exe 和 AppImage 可以从你放置它们的任何文件夹运行，并且你可以随时移动它们：应用保存的数据都在它自己的文件夹中（参见 [Where it keeps things](#where-it-keeps-things)），绝不在其旁边。

## 它通过互联网发送的内容

默认情况下：什么都不发送。打开时不会从互联网加载任何内容（关闭了拼写检查器）。您的截图和
录制内容永远不会离开您的计算机。**屏幕上的文本**使用 Windows 自身的文本识别功能，**读取二维码**
使用应用程序内的二维码读取器：两者仅在您的计算机上工作，绝不会联网（包含链接的二维码只有在您点击其通知时才会
打开）。

- **✨ Claude**（仅当您启用它、添加您的密钥并在编辑器中使用它时）：编辑器的图片（缩小）和您提出的问题会通过您的密钥发送到 Anthropic 的 API。
- **获取**（仅当您按下它并确认时）：会向该工具的 GitHub 发布页面 (api.github.com) 请求最新
  版本，然后下载该文件。
- **检查更新：** 会向此仓库的发布页面请求最新版本。
- **其网站：** 仅在您点击它时，会在您的浏览器中打开该工具的网站。
- **aGoldenHub 卡片和栏**（设置 → aGoldenHub）：卡片显示其他公共 aGolden 应用程序之一，并链接到
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在应用程序底部显示 aGoldenHub 栏**（默认关闭）会添加一个遍历它们的栏。两者都是
  纯链接：除非您点击其中一个，否则不会加载或发送任何内容。

## 它存储位置

- **Windows:** 应用的所有内容都保存在你自己的 Windows 账户的一个文件夹中，`C:\Users\<you>\aGolden\aGoldenCapture`：
  `Settings`（它的设置、历史记录列表、未完成编辑的草稿、如果你添加了 Claude API 密钥），`Files`（你的捕获内容，除非你在“设置 → 文件”中选择另一个文件夹），以及，如果应用需要一个辅助程序，`bin`（每次启动前都会检查其 SHA-256；没有任何程序从临时文件夹运行）。只有你的账户可以打开它，因此共享电脑上的每个账户都有自己的文件夹。
- **Linux:** 同样，在 `~/aGolden/aGoldenCapture` 中。
- **.exe（或 AppImage）可以放在任何文件夹中**，你可以随时移动它：没有任何东西依赖于它的位置。它永远不会
  自行移动。
- **从早期版本迁移:** 它的设置将从 `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`) 迁移到这里；
  只有在复制检查通过后，旧文件夹才会被删除。早期版本使用的仍然包含文件的文件文件夹将继续使用（没有任何东西会自行移动）。**设置 → 文件** 然后将该文件夹显示为 *(旧的默认文件夹，仍在
  使用)*，并带有一个 **移动到 aGolden 文件夹** 按钮：它会询问是否要移动应用在那里保存的捕获内容 (**移动它们** / **保留在当前位置**；该文件夹中的其他任何内容都保持不变），然后新的捕获内容将转到 `Files` 文件夹。
- **密钥（你的 Claude API 密钥）以加密方式保存:** 在 Windows 上使用 Windows 账户自身的保护 (DPAPI)，在 Linux 上使用
  系统密钥环（如果没有密钥环：仅在应用运行时，因此下次需要重新输入）。
  早期版本中以明文保存的密钥将在首次读取时进行加密。

**设置 → 文件 → 更改…** 选择另一个文件夹；**使用默认文件夹** 返回。当你更改它时，应用会询问是否要移动已经保存的内容：只有它在那里保存的捕获内容（历史记录中的内容）会移动；该文件夹中的其他任何内容都保持不变，如果其中没有任何属于它的内容，则不会询问任何内容。设置 → **此应用文件夹** → **打开** 显示应用本身的位置。

## 它在您的电脑上写入的内容

当应用运行时，它大约每两秒钟在其自己的 `Settings` 文件夹中查找两个小提示文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用之前留下，或者当您选择其 **强制关闭** 时（打开的副本然后正常退出），以及 `raise.txt`，由 aGoldenHub 在您点击那里已打开的应用时留下（它会移到前台）。该应用会删除该提示并从中读取任何内容；它也会在启动时删除残留的提示。没有任何内容会在线。

您的截取内容位于 C:\Users\<you>\aGolden\aGoldenCapture\Files（Linux：~/aGolden/aGoldenCapture/Files；或您选择的文件夹；仅当 **将其保存在截取文件夹中** 开启时才保存）；在它的 `Settings` 文件夹中：它的设置、历史记录列表、未完成编辑的草稿、您的 Claude API 密钥（仅当您添加一个时），以及您使用“选择文件…”选择的工具的位置；当正在制作 GIF 或编辑时，它会创建一个自己的临时文件夹，并在完成后删除；工具下载位于共享 aGolden 工具文件夹内的 .downloads 文件夹中（每次下载后清空）。

**对 Windows 的更改（Windows 11，仅在设置 → 热键 → 占用 Print Screen 键时）：** 在您自己的帐户设置中，一个值 `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`，使用 Windows 自身的 `reg.exe` 设置为 0。之前的状态会被保留并在您关闭开关、以及通过重置和卸载时恢复。如果您在开关开启时手动删除该应用，请先关闭开关，或手动将该值改回（Windows 设置 → 辅助功能 → 键盘 → *使用 Print Screen 键打开屏幕截图*）。

**它启动的程序（新的）：** `reg.exe`（仅用于该开关：读取、设置或删除该值）。它的辅助程序还会告诉 Windows 设置已更改，因此 Print Screen 会立即生效。

## 弹出窗口和命令窗口

每一个问题和消息都是应用自己的弹出窗口，具有其独特的外观。命令窗口仅在两种情况下出现，并且应用内弹出窗口会先告知其作用：在更新安装时（**更新至 v…**、**强制更新**或**当我按下检查更新时立即安装**：Windows 自己的命令提示符等待应用关闭，将新版本替换旧 .exe 文件，再次打开应用并关闭自身），以及在危险区域进行**重置应用** / **卸载**操作时（在应用关闭后完成任务）。

**强制关闭**（当您打开第二个副本而一个已经打开时提供）：如果打开的副本以管理员身份运行，并且 Windows 拒绝关闭它，则会显示一个弹出窗口并首先询问。只有在按下 **是** 之后，应用才会启动 Windows PowerShell 一次，不显示窗口，以向 Windows 请求管理员权限（Windows 会显示其自身的问题）并关闭该副本；不会运行其他任何程序。**否** 将保持所有内容不变。

**退出 …？** 提示（当 **退出前询问** 开启时显示）有一个 **不再询问** 复选框：选中它并按下 **退出** 会关闭 **退出前询问**，而设置可以将其重新开启。没有其他弹出窗口具有这样的复选框；危险区域以及任何移动或删除文件的操作都会每次询问。

## 自己验证

- **代码：** 应用运行的所有代码都在这个仓库中 (`desktop/` 和 `web/`)。
- **由 GitHub 构建：** 每次发布都是由 GitHub Actions 从此代码构建的 ([`.github/workflows/build.yml`](.github/workflows/build.yml))，在 GitHub 自己的机器上（Windows 和 Linux）；没有任何文件是手动上传的。每个发布都会命名提交并链接到确切的构建。
- **签名证明：** GitHub 签署了记录，表明哪个构建生成了每个文件。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 和 VirusTotal：** 每个版本都会列出每个文件的 SHA-256 并链接到其 VirusTotal 扫描（大约 70 个杀毒引擎）。
- **没有日志服务器：** 该应用没有发送日志或报告的地址。

## 移除它

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除您的捕获历史记录、未完成编辑的草稿及其设置，以及您的 Claude API 密钥。 **您保存的文件会保留**，除非您勾选下面的框。

**从应用内：** 设置 → **危险区域**（深红色，折叠状态直到您打开它）。按按钮 3 次，然后应用会
再次询问并显示哪些内容会删除以及哪些内容会保留；除非您说“是”，否则不会发生任何事情。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开它。
- **卸载** 会删除其 `Settings` 和 `bin` 文件夹、快捷方式以及 Windows 启动项（Linux：登录时），然后会告诉您
  .exe 文件在哪里（它也只有当它位于应用的文件夹内时才会被删除；否则您需要自行删除）。
  **您保存的捕获内容会保留**，除非您勾选 **同时删除我的保存文件（N 个文件，X MB）**（默认未勾选）。您选择的文件夹始终会保留。应用的文件夹只有在其内部没有任何内容时才会删除。
- 两者都会将 Windows 的 *使用 Print screen 键打开屏幕截图* 设置恢复到原始状态（如果应用更改了它）。

**手动移除：**

**Windows：** 关闭它（包括从托盘），然后删除您放置的 `aGoldenCapture.exe`，然后删除 `C:\Users\<you>\aGolden\aGoldenCapture`
（其 `Files` 文件夹包含您保存的内容：如果您需要它，请保留它）。如果您启用了 *开机启动*，请先将其关闭。如果您启用了 *接管 Print screen 键*，也请先将其关闭。您通过 *获取它* 获取的工具位于 `%LOCALAPPDATA%\aGolden tools`（其他 aGolden 应用也使用它们：只有在没有应用需要它们时才删除它）。

**Linux：** 关闭它（包括从托盘），然后删除 `aGoldenCapture.AppImage`，然后删除 `~/aGolden/aGoldenCapture`。如果您启用了 *登录时启动*，
请先将其关闭（或删除其在 `~/.config/autostart` 中的文件）。存储在您的系统密钥环中的密钥将保留在那里，直到您使用桌面密钥环应用将其删除。工具位于 `~/.local/share/aGolden tools`。

## 许可

ffmpeg 和 gifski 不是应用的一部分：您需要从其各自的开发者处自行获取它们，并受其各自的许可协议约束（ffmpeg：BtbN 构建中的 GPL；gifski：AGPL-3.0）。当工具的下载包含许可文件时，该文件会保存在应用的文件夹中。

## 更改内容

请参阅 [CHANGELOG.md](CHANGELOG.md)。

## 许可

MIT，请参阅 [LICENSE](LICENSE)（ffmpeg 和 gifski 拥有各自的授权，见上方）。这是一个业余项目，按原样提供，不提供任何担保。
