<!-- source-sha256: 9c4f0a62793081786f3f9a848f2dee94fd544ee220d5734231cb7138d6b802ca -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCapture" width="100%"></p>

# aGoldenCapture

截图、屏幕录制以及编辑器，风格类似 ShareX。适用于 Windows 和 Linux。所有内容均保留在您的
计算机上：不会上传任何数据。

- **捕获：** 一个区域（拖拽选择区域；在 Windows 上，点击窗口后选区会自动吸附到该窗口）、一个固定区域（每次都是同一区域）、活动窗口（Windows）、全屏，或从剪贴板。放大镜会显示精确的像素。
- **录制** 屏幕或某个区域为 MP4 视频（如果开启，会包含电脑的声音），可以暂停和恢复，或者 **录制 GIF**：录制内容会在你的电脑上生成为 GIF。
- **让 aGoldenCapture 不出现在截图中**（设置 → 录制，初始为关闭）：就像 OBS 一样，窗口保持打开但永远不会出现在截图或录制中，也不会出现在其他应用的捕获或屏幕共享中。此版本在首次打开时会将其关闭一次，即使你之前开启了它。
- **工具：** 选取颜色（复制其代码）、读取二维码、从屏幕提取文字（Windows 自带的文字识别，仅限 Windows）。
- **编辑器：** 裁剪、箭头、线条、方框、圆形、画笔、荧光笔、文本、编号步骤、模糊和像素化，支持图层、撤销和重做。然后可以保存、另存为、复制，或置顶（使其保持在所有窗口之上）。
- **视频 / GIF 编辑器：** 将录制内容切割成片段，删除或重新排序，裁剪、调整大小、调整速度、倒放，可选择带声音或不带声音，然后保存为 MP4 或 GIF 副本（原始文件永远不会被修改）。
- **历史记录** 列出在此电脑上捕获的所有内容，并包含草稿，用于保存稍后完成的编辑。**搜索我截图中的文字**（Windows，关闭）：Windows 自带的文字识别会在本地读取每张图片一次，因此历史记录的搜索可以根据图片内容找到它们。
- **滚动捕获（Windows）：** 选择一个区域，按下开始，应用会自动在该区域上滚动鼠标滚轮，并将视图拼接成一张长图（它从不发送按键或点击）。
- **全屏：** 将所有屏幕合并为一张图片，或者你选择的显示器（或鼠标所在的显示器）。
- **录制：** 你的麦克风（与电脑声音混合）和你的网络摄像头在一个圆形气泡中，两者默认关闭；可以移动和调整录制区域的大小。
- **美化**（背景、周围留白、圆角、阴影、边框）和**突出显示**（聚光灯、放大镜）在编辑器中。
- **整页（Brave 和其他 Chromium 浏览器，关闭）：** 浏览器扩展程序绘制整个网页并将其传递给应用。设置 → 浏览器扩展程序（整页）→ **允许浏览器扩展程序将页面传递给应用** 初始为关闭；开启后，应用会将扩展程序写入 `C:\Users\<you>\aGolden\aGoldenCapture\extension` 并仅在本机监听（`127.0.0.1`，端口 47613–47616 或空闲端口），仅使用应用提供的密钥从扩展程序获取图片。你需要自己加载它（brave://extensions → 开发者模式 → 加载已解压的扩展程序）。
- **备份（可选，关闭）：** 将此应用的设置副本保存到你选择的位置：一个文件夹（OneDrive、Google Drive 和 Dropbox 文件夹也可用）、U 盘，或 WebDAV / Nextcloud（你输入的地址）。你的密钥仅在你使用密码锁定副本时才会被包含（AES-256-GCM）。
- **设置 → 日志：** 应用仅在本机保留一份简短的自身错误列表（`Settings\logs\errors.txt`，最多 512 KB）；不会发送任何内容。**导出我的日志** 会保存一份副本，其中包含你的用户名、此电脑的名称、你的主文件夹、电子邮件和互联网地址，并移除密钥，且在保存前显示给你。
- **✨ AI（可选，关闭：设置 → AI/互联网 初始为关闭）。** 在编辑器中：复制图片中的文字、翻译、解释、命名，或 **隐藏个人信息**（模糊其找到的姓名、电子邮件、数字和人脸）。由谁回答由你选择：**Claude**（你自己的密钥，`api.anthropic.com`）、**OpenRouter**（你自己的密钥，`openrouter.ai`；免费模型由可能保留你发送内容的提供商运行，卡片上会有说明）、**其他服务**（你输入的任何 OpenAI 兼容地址和密钥）或 **本机**（Ollama 位于 `127.0.0.1:11434`：没有任何内容离开你的电脑）。每个卡片都会说明数据去向和发送内容。
- **AI 在你想要之前不会显示。** 设置 → **显示 AI 功能** 初始为关闭：在你开启之前，应用中任何地方都不会显示关于 AI 的内容，所有 AI 设置均为关闭，且永远不会向 AI 发送任何内容。
- **初始没有任何功能开启。** 设置中的每个开关初始均为关闭，且未设置任何快捷键：在设置 → 快捷键 中选择你的（例如 `Ctrl+PrintScreen` 用于区域）。
- **截图去向：** 当所有“截图后”开关均关闭时，应用窗口会弹出，新的截图位于 **最新** 和 **历史记录** 中，标记为“未保存”，并带有 **保存** 按钮。未保存的截图会在应用关闭时删除；开启 **保存在截取文件夹中** 以保留所有截图（在截取文件夹中：C:\Users\<you>\aGolden\aGoldenCapture\Files）。

在 Windows 11 上，如果 `PrintScreen` 快捷键打开了 Windows 自带的截图工具，设置会建议将该键交给 aGoldenCapture（这会关闭 设置 → 辅助功能 → 键盘 → “使用 Print screen 键打开屏幕捕获”）。
**设置 → 快捷键 → 接管 Print Screen 键**（Windows 11，初始为关闭状态）可以永久实现此功能：它会关闭相同的 Windows 设置（通过 `reg.exe`，在您自己的账户设置中），并且普通的 Print screen 键将执行您选择的操作（默认为区域截图）。该设置之前的状态会被保存，并在您关闭开关、重置以及卸载时恢复。每次更改该设置时，都会通知 Windows 键盘设置已更改（与 Windows 自身设置页面发送的消息相同，由应用的辅助程序发送），因此 Print screen 会立即生效；如果 Windows 的工具仍然打开（或无法恢复），请注销 Windows 并重新登录一次。当 aGoldenCapture 未运行时，Print screen 键不起作用。其下方的 **打开 Windows 设置** 会打开 Windows 设置中的该页面，以便您自行切换或检查。
**设置 → 快捷键 → 重置快捷键** 用于某个截图键不再起作用的情况：它会停止卡住的截图（绝不会中断正在进行的录制）并重新获取按键，而无需关闭应用。应用也会自动执行此操作：当按下截图键且某个截图已卡住 20 秒（屏幕上没有选择器，也没有录制）时，卡住的截图会被丢弃，新的截图开始；无法获取的按键会每 15 秒重新请求一次。打开的选择器或录制永远不会因此被中断。两者均不会保存或发送任何内容。
在 Linux 上，某些桌面环境（大多数 Wayland 环境）不允许应用在未经询问的情况下拥有快捷键或捕获屏幕：请使用应用内的按钮，或托盘图标。

## 语言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、Українська、Türkçe、日本語、한국어、简体中文 和 繁體中文。除 English 外的所有语言均由本地 AI 模型翻译并经过检查：少数行可能仍保留为 English 或读起来略显生硬。欢迎提出更正（请提交 issue）。

应用启动时会使用设备语言（如果支持），否则使用英语。**设置 → 语言**可随时更改：这是一个可折叠的菜单，带有搜索框，每种语言都用其自身名称书写。所有文本都包含在应用本身中（`web/lang/`）：没有在线翻译，也没有任何下载。

## 特别感谢

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人类大脑，测试与创意
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人类大脑，测试与创意
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人类大脑，测试与创意
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人类大脑，测试与创意

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="捕获"></a><br><b>捕获</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="设置 （全部关闭，无快捷键，虚构路径）"></a><br><b>设置 （全部关闭，无快捷键，虚构路径）</b></td></tr>
</table>

<sub>截图为使用此代码生成的应用自身界面，在预览模式下截取。图中显示的路径和文件均为虚构（`C:\Users\You\…`）。</sub>

## 首次启动

首次打开应用时（以及每次更新后），简短的**开始设置**流程会逐一引导你完成每一项设置，每次显示一个屏幕。除非你主动更改，否则不会修改任何内容；**跳过开始设置**将保持所有设置不变，而通过“设置 → 开始设置 → **再次运行开始设置**”可以重新显示该流程。**退出前询问**（位于“设置”中，默认关闭）会使得点击 X 或“退出”时先进行确认。

## 工具

截图无需任何额外配置。**录制 GIF** 和 **视频 / GIF 编辑器** 使用两个免费工具，这些工具列在
**设置 → 工具** 中，并显示是否已找到以及它们的用途：

- **ffmpeg**（这两项功能所需）。在 Windows 上，**获取** 会下载 BtbN 的 ffmpeg 构建版本
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds))。在 Linux 上，使用 `sudo apt install ffmpeg` 安装。
- **gifski**（可选，生成视觉效果最佳的 GIF；如果没有它，ffmpeg 会负责生成）。**获取**（Windows 和 Linux）会
  从 [gifski's GitHub releases](https://github.com/ImageOptim/gifski) 下载它。

**获取** 仅在你按下它时生效，且仅在你指定了哪个文件、多大尺寸以及从哪里下载之后。文件会先与 GitHub 提供的 SHA-256 校验值进行核对，然后放入共享的 aGolden 工具文件夹（系统中不会安装任何内容）。
下载内容会进入共享 aGolden 工具文件夹内的 .downloads 文件夹，并在每次下载后清空。每个工具还有一个 **官方网站** 按钮。

通过 **获取** 获得的工具都保存在同一个文件夹中，`%LOCALAPPDATA%\aGolden tools`（Linux：`~/.local/share/aGolden tools`）。其他 aGolden 应用使用相同的文件夹，因此你在其中一个应用中获取的工具会被其他应用找到：只需获取一次。查找顺序首先是该文件夹，然后是你选择的文件、常规安装文件夹和 PATH。

已经在其他地方拥有某个工具？应用也会在常规安装文件夹（优先最新版本）、winget、Chocolatey 和 Scoop 的文件夹中以及你的 PATH 上找到它。或者按下 **选择文件…** 指向你的副本（仅在此设备上记住；**Forget my choice** 可撤销此操作）。它从不查找其他应用自己的文件夹。如果缺少某个工具，录制 GIF 和编辑器会指出缺少哪一个，而不是直接失败。

## 请勿以管理员身份运行

aGoldenCapture 无需管理员权限，且 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 不再提供以管理员身份打开的选项。如果您自行以这种方式打开（右键 → 以管理员身份运行），**录制视频或 GIF 将无法正常工作**：Windows 拒绝将屏幕交给以管理员身份运行的程序的录制器（这是该应用所基于的引擎的限制；截图不受影响）。当这种情况发生时，应用会给出提示：请关闭应用，以正常方式重新打开，然后再次录制。当捕获内容按程序排序时，本身以管理员身份运行的程序将以其文件名显示。

## 安装

从 [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases) 下载最新文件：

- **Windows：** `aGoldenCapture.exe`（无需安装）。
- **Linux：** `aGoldenCapture.AppImage`：允许其作为程序运行（`chmod +x`），然后启动它。

该应用仅在你要求时（设置 → Check for updates）或每次打开时（如果你开启了该选项）检查更新。找到的新版本仅在你按下“更新”时才会安装，除非你开启了 **Install right away when I press Check for updates**（设置 → Updates，默认关闭）。

.exe 和 AppImage 可以从你放置它们的任何文件夹运行，并且你可以随时移动它们：应用保存的内容位于其自己的文件夹中（参见 [Where it keeps things](#where-it-keeps-things)），而不是在其旁边。

## 它通过互联网发送什么

默认情况下：什么都不发送。应用打开时不会从互联网加载任何内容（拼写检查已关闭）。您的截图和
录制内容永远不会离开您的计算机。**屏幕上的文本** 使用 Windows 自身的文本识别功能，**读取二维码**
使用应用内置的二维码读取器：两者都仅在您的计算机上运行，从不联网（如果二维码中包含链接，只有当您点击其通知时才会打开该链接）。

- **✨ AI**（仅当您选择其中一个、添加其密钥并在编辑器中使用它时）：编辑器中的图片（已缩小）以及您提出的问题会发送给您选择的 AI：`api.anthropic.com`（Claude）、`openrouter.ai`（OpenRouter）、您输入的地址（其他服务），或者不离开此计算机（本机，`127.0.0.1:11434`）。**测试** 和 **刷新** 会向该服务请求其模型列表。
- **备份到 WebDAV / Nextcloud（仅当您添加该位置时）：** 设置副本会发送到您输入的地址，并附带您提供的用户名和应用密码。
- **完整页面：** 不是互联网：当开关打开时，应用会在 `127.0.0.1` 上监听您自己浏览器中的扩展程序，仅在此计算机上运行。
- **获取**（仅当您按下它并确认时）：向该工具的 GitHub 发布页面（api.github.com）请求最新版本，然后下载该单个文件。
- **检查更新：** 向此仓库的 Releases 页面请求最新版本。
- **官方网站：** 在您的浏览器中打开该工具的官方网站，仅当您点击它时。
- **aGoldenHub 卡片和栏**（设置 → aGoldenHub）：卡片显示其他公开 aGolden 应用之一，并包含指向
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的链接；**在应用底部显示 aGoldenHub 栏**（初始为关闭状态）会添加一个用于浏览这些应用的栏。两者都是
  纯链接：在您点击其中一个之前，不会加载或发送任何内容。

## 数据存储位置

- **Windows：** 应用保存的所有内容都位于您 Windows 账户下的一个文件夹中，即 `C:\Users\<you>\aGolden\aGoldenCapture`：
  `Settings`（其设置、历史记录列表、未完成编辑的草稿、如果您添加的 AI 密钥、`logs` 中的错误列表、保存在此计算机上的备份副本）、`extension`（仅在开启 Full 页面开关时存在）、`Files`（您的捕获文件，除非您在 设置 → 文件 中选择了其他文件夹），以及如果应用需要辅助程序，则还有 `bin`（每次启动前都会对照其 SHA-256 进行校验；不会从临时文件夹运行任何内容）。只有您的账户可以打开它，因此共享 PC 上的每个账户都有自己独立的文件夹。
- **Linux：** 相同，位于 `~/aGolden/aGoldenCapture`。
- **.exe（或 AppImage）可以放在任何文件夹中**，并且您可以随时移动它：没有任何内容依赖于它的位置。它永远不会自行移动。
- **来自早期版本：** 其设置会从 `%APPDATA%\aGoldenCapture`（Linux 为 `~/.config/aGoldenCapture`）一次性迁移到这里；只有在副本经过校验后，旧文件夹才会被删除。早期版本使用且仍包含文件的文件文件夹将继续被使用（没有任何内容会自行移动）。**设置 → 文件** 随后会将该文件夹显示为 *(较早的默认值，仍在使用)*，并附带一个 **Move to the aGolden folder** 按钮：它会询问是否移动应用保存在那里的捕获文件（**Move them** / **Leave them where they are**；该文件夹中的其他内容保持不变），之后新的捕获文件将保存到 `Files`。
- **密钥（您的 AI 密钥）以加密方式保存：** 在 Windows 上使用 Windows 自身针对您账户的保护机制（DPAPI），在 Linux 上使用系统密钥环（如果没有密钥环：仅在应用运行期间保存，因此下次您需要重新输入）。早期版本以纯文本保存的密钥会在首次读取时被加密。

**设置 → 文件 → Change…** 用于选择另一个文件夹；**Use the default** 用于恢复默认。当您更改它时，应用会询问是否移动已保存的内容：仅移动它保存在那里的捕获文件（即其 历史记录 中的那些）；该文件夹中的其他内容保持不变，如果没有属于它的内容，则不会询问。设置 → **This app's folder** → **Open** 显示应用本身所在的位置。

## 它在你的电脑上写入的内容

在应用运行期间，它大约每秒两次检查其自身 `Settings` 文件夹中的两个小型笔记文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用前留下，或者当你选择此应用的 **Force close** 时由该应用的第二个副本留下（此时已打开的副本将以正常方式退出）；以及 `raise.txt`，由 aGoldenHub 在你点击该应用（当它已经打开时）时留下（它会被置于前台）。应用会删除该笔记，且不从中读取任何内容；启动时也会删除遗留的笔记。没有任何内容会上传到网络。

你的截图位于 C:\Users\<you>\aGolden\aGoldenCapture\Files（Linux：~/aGolden/aGoldenCapture/Files；或你选择的文件夹；仅当 **Keep it in the captures
folder** 开启时保存截图）；在其 `Settings` 文件夹中：其设置、历史记录列表、未完成编辑的草稿、你的 AI 密钥（仅当你添加时）、其错误列表（`logs\errors.txt`），以及你通过 选择文件… 选择的工具所在位置；在制作 GIF 或编辑时，其自身的临时文件夹，完成后删除；工具下载位于共享的 aGolden 工具文件夹内的 .downloads 文件夹中（每个工具下载后清空）。

**对 Windows 的更改（仅限 Windows 11，且仅在 设置 → 快捷键 → 接管 Print Screen 键 开启时）：** 在你自己的账户设置中的一个值，`HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`，使用 Windows 自带的 `reg.exe` 设置为 0。之前的值会被保留，并在你关闭开关时、通过 Reset 和 Uninstall 时恢复。如果你在开关开启时手动删除应用，请先关闭开关，或自行将该值恢复（Windows 设置 → 辅助功能 → 键盘 → *使用 Print screen 键打开屏幕捕获*）。

**它启动的程序（新增）：** `reg.exe`（仅用于该开关：读取、设置或删除该单个值）。其自身的辅助程序也会通知 Windows 该设置已更改，以便 Print screen 立即生效。

## 弹窗与命令窗口

每个问题和消息都是应用自身的弹窗，拥有独立的外观。命令窗口仅在两种情况下显示，且应用内的弹窗会先行说明，并解释其功能：当更新正在安装时（**Update to v…**、**Force update**，或**Install right away when I press Check for updates**：Windows 自带的命令提示符会等待应用关闭，将新版本替换旧的 .exe，重新打开应用并自行关闭），以及在危险区域中的 **Reset the app** / **Uninstall**（应用关闭后完成操作）。

**Force close**（当已有一个实例正在运行时，再次打开第二个副本会提供此选项）：如果正在运行的副本以管理员身份运行且 Windows 拒绝关闭它，弹窗会说明情况并先行询问。只有在点击 **Yes** 后，应用才会启动一次 Windows PowerShell（无窗口），向 Windows 请求管理员权限（Windows 会显示其自身的询问）并关闭该副本；不会运行任何其他内容。**No** 则保持一切不变。

**Quit …?** 询问（在 **Ask before quitting** 开启时显示）包含一个 **Don't ask again** 复选框：勾选它并点击 **Quit** 会关闭 **Ask before quitting**，而 设置 会将其重新开启。没有其他弹窗包含此类复选框；危险区域以及任何移动或删除文件的操作每次都会询问。

## 自行验证

- **代码：** 应用运行的所有内容都在本仓库中（`desktop/` 和 `web/`）。
- **由 GitHub 构建：** 每个版本均由 GitHub Actions 基于此代码（[`.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的机器上（Windows 和 Linux）生成；没有任何内容通过手动上传。每个版本都会注明提交信息并链接到确切的构建。
- **签名证明：** GitHub 会对生成每个文件的构建记录进行签名。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 和 VirusTotal：** 每个版本都会列出每个文件的 SHA-256 值，并链接其 VirusTotal 扫描结果（约 70 个杀毒引擎）。
- **无日志服务器：** 该应用没有用于发送日志或报告的地址。

## 移除

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除你的截图历史记录、未完成的编辑草稿以及其设置，包括你的 Claude API 密钥。**你保存的文件会保留**，除非你勾选下方的复选框。

**从应用内：** 设置 → **危险区域**（深红色，默认折叠，需展开）。连续按按钮 3 次，然后应用
会再次询问并准确显示哪些内容会被删除、哪些会保留；除非你点击“是”，否则不会发生任何操作。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开它。
- **卸载** 会移除其 `Settings` 和 `bin` 文件夹、其快捷方式以及开机自启动（Linux：登录时自启动），然后告诉你
  .exe 文件的位置（仅当它位于应用文件夹内时才会被删除；否则请自行删除）。
  **你保存的截图会保留**，除非你勾选 **同时删除我保存的文件（N 个文件，X MB）**（初始状态为未勾选）。你
  自行选择的文件夹始终会保留。仅当应用文件夹内没有其他内容时，该文件夹才会被删除。
- 两者都会首先恢复 Windows 的 *使用 Print Screen 键打开屏幕截图* 设置，如果应用曾修改过该设置。

**手动操作：**

**Windows：** 关闭应用（包括从系统托盘关闭），然后删除你放置的 `aGoldenCapture.exe`，接着删除 `C:\Users\<you>\aGolden\aGoldenCapture`
（其 `Files` 文件夹包含你保存的内容：如需保留请保留该文件夹）。如果你开启了 *随 Windows 启动*，请先关闭它。如果你开启了 *接管 Print Screen 键*，也请先关闭它。通过 *获取* 获得的工具位于 `%LOCALAPPDATA%\aGolden tools`（其他 aGolden 应用也使用它们：仅当没有其他应用需要时才删除）。

**Linux：** 关闭应用（包括从系统托盘关闭），然后删除 `aGoldenCapture.AppImage`，接着删除 `~/aGolden/aGoldenCapture`。如果你开启了 *登录时启动*，
请先关闭它（或删除 `~/.config/autostart` 中的相关文件）。保存在系统密钥环中的密钥会一直保留，直到你使用桌面的密钥环应用将其移除。工具位于 `~/.local/share/aGolden tools`。

## 许可证

ffmpeg 和 gifski 并非本应用的一部分：您需要自行从各自的官方来源获取，并遵循其各自的许可证
（ffmpeg：BtbN 构建版本采用 GPL 许可证；gifski：AGPL-3.0）。如果工具的下载包中包含许可证文件，该文件将保存在应用文件夹中该工具的旁边。

## 变更内容

参见 [CHANGELOG.md](CHANGELOG.md)。在应用中：**设置 → 提出建议或报告错误**（会打开此页面；应用本身不发送任何内容）。

## 许可证

MIT，参见 [LICENSE](LICENSE)（ffmpeg 和 gifski 拥有各自的许可证，见上文）。这是一个业余项目，按原样提供，不提供任何担保。
