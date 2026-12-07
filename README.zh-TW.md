<!-- source-sha256: 4652ab602d19bf42b8f23ee36101dcc3a56f16f9e0b5f3689e1a5c722e642231 -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

# aGoldenCapture

類似 ShareX 風格的螢幕截圖、螢幕錄影和編輯器。適用於 Windows 和 Linux。所有內容都保留在您的電腦上：不會上傳任何內容。

- **擷取：** 區域（拖曳選取區域；在 Windows 上，點擊視窗會自動對齊）、固定區域（每次都是相同的區域）、目前視窗（Windows）、全螢幕，或來自剪貼簿。一個放大鏡會顯示精確的像素。
- **錄製** 螢幕或區域為 MP4 影片（如果開啟，則包含電腦聲音），暫停和恢復，或 **錄製 GIF**：錄製內容會在本機電腦上製作成 GIF。
- **讓 aGoldenCapture 不出現在擷取畫面中**（設定 → 錄製，預設關閉）：類似 OBS，視窗會保持開啟但永遠不會出現在螢幕截圖或錄製內容中，也不會出現在其他應用程式的擷取或螢幕分享中。此版本在首次開啟時會關閉它，即使您之前已開啟。
- **工具：** 選擇顏色（複製其代碼）、讀取 QR 碼、螢幕文字（僅限 Windows，使用 Windows 自帶的文字辨識功能）。
- **編輯器：** 裁剪、箭頭、線條、方框、圓圈、筆、標記筆、文字、編號步驟、模糊和像素化，具有圖層、復原和重做功能。然後儲存、另存為、複製或置頂（保持在所有視窗之上）。
- **影片 / GIF 編輯器：** 將錄製內容分割成片段、移除或重新排序、裁剪、調整大小、速度、反轉，有或沒有聲音，然後儲存 MP4 或 GIF 副本（原始檔案永遠不會更改）。
- **歷史記錄** 列出此電腦上擷取的所有內容，以及草稿供您稍後編輯完成。
- **✨ Claude**（可選，預設關閉：設定 → Claude，使用您自己的 Claude API 金鑰）：在編輯器中，複製圖片中的文字、翻譯、解釋、命名，或 **隱藏個人資訊**（模糊化找到的姓名、電子郵件、電話號碼和人臉）。您需要向 Anthropic 支付每次請求的費用。
- **AI 在您需要時才會出現。** 設定 → **顯示 AI 功能** 預設關閉：直到您開啟它，應用程式中的任何地方都不會顯示有關 AI 的資訊，所有 AI 設定都關閉，並且任何內容都不會發送到 AI。
- **一開始沒有任何功能開啟。** 設定中的每個開關預設關閉，並且沒有設定任何熱鍵：在設定 → 熱鍵中選擇您自己的熱鍵（例如 `Ctrl+PrintScreen` 用於區域擷取）。
- **螢幕截圖的儲存位置：** 關閉每個「螢幕截圖後」開關時，應用程式視窗會彈出，新的螢幕截圖會顯示在 **最新** 和 **歷史記錄** 中，標記為「未儲存」，並帶有 **儲存** 按鈕。如果您沒有儲存，它會在應用程式關閉時刪除；開啟 **將其保留在擷取資料夾中** 以保留所有內容（擷取資料夾：C:\Users\<您>\aGolden\aGoldenCapture\Files）。

On Windows 11, 如果 `PrintScreen` 熱鍵開啟 Windows 自帶的截圖工具，設定會提供將該熱鍵交給
aGoldenCapture 的選項（關閉「設定 → 輔助使用 → 鍵盤 → 使用 Print Screen 鍵開啟螢幕截圖」）。
**設定 → 熱鍵 → 接管 Print Screen 鍵**（Windows 11，預設關閉）可以徹底做到：它會關閉相同的
Windows 設定（使用 `reg.exe`，在您自己的帳戶設定中），並且普通的 Print Screen 鍵會執行您選擇的操作
（預設為區域截圖）。設定的原始狀態會被保留，並在您關閉開關、重置和卸載時恢復。每次更改該設定時，Windows 會收到鍵盤設定已更改的通知（與應用程式的輔助程式發送的訊息相同），因此 Print Screen 會立即生效；如果 Windows 的工具仍然
開啟（或沒有恢復），請登出 Windows 並重新登入。當 aGoldenCapture 未執行時，Print Screen
無任何作用。**開啟 Windows 設定**會在下方開啟 Windows 設定的該頁面，以便您自行翻轉或檢查。
**設定 → 熱鍵 → 重置截圖鍵**用於截圖鍵不再起作用時：它會停止卡住的截圖（從未進行錄製），並重新獲取鍵位，而無需關閉應用程式。應用程式也會
自行執行此操作：當按下截圖鍵，且截圖卡住 20 秒（螢幕上沒有取樣器，沒有錄製），卡住的截圖會被放棄並開始新的截圖；無法獲取的鍵位
每 15 秒會再次請求。開啟的取樣器或錄製永遠不會被此操作中斷。兩者都不會保存或發送任何內容。
在 Linux 上，某些桌面環境（大多數 Wayland 環境）不允許應用程式擁有熱鍵或在未經請求的情況下截取螢幕：請使用應用程式中的按鈕或托盤圖示。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. 除了英文以外，所有語言都是使用本地 AI 模型翻譯，然後進行檢查：可能會有幾行文字仍然是英文，或讀起來略顯生硬。歡迎提供更正（開立 issue）。

應用程式會以您裝置的語言開啟（如果有的話），否則則以英文開啟。**Settings → Language** 可以隨時更改語言：這是一個可以摺疊的選單，帶有搜尋框，每種語言都以其自身名稱顯示。所有文字都包含在應用程式本身中 (`web/lang/`)：沒有任何內容是在網路上翻譯或下載的。

## 特別感謝

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人工智慧、測試與想法
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人工智慧、測試與想法
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人工智慧、測試與想法
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人工智慧、測試與想法

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Capture"></a><br><b>Capture</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="設定 (全部關閉，無熱鍵，虛構路徑)"></a><br><b>Settings (everything off, no hotkeys, made-up paths)</b></td></tr>
</table>

<sub>螢幕截圖是使用此程式碼製作的應用程式介面，是在預覽模式下拍攝的。顯示的路徑和檔案都是虛構的 (`C:\Users\You\…`)。</sub>

## 初次啟動

您第一次開啟 (以及更新後的一次)，一個簡短的 **開始設定** 會逐一瀏覽每個設定。除非您更改，否則不會有任何變更；**略過開始設定** 會保持所有設定不變，而「設定 → 開始設定 → **再次執行開始設定**」會再次顯示它。**退出前詢問** (設定，關閉) 會先詢問關閉和退出。

## 工具

Screenshots need nothing more. **Record GIF** 和 **video / GIF editor** 使用兩個免費工具，列於
**Settings → Tools** 中，顯示是否找到以及用途：

- **ffmpeg** (這兩個工具需要)。在 Windows 上，**Get it** 會下載 BtbN 的 ffmpeg 建置
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds))。在 Linux 上，使用 `sudo apt install ffmpeg` 安裝。
- **gifski** (可選，產生最佳外觀的 GIF；若沒有它，ffmpeg 會產生 GIF)。**Get it** (Windows 和 Linux) 會從 [gifski's GitHub releases](https://github.com/ImageOptim/gifski) 下載。

「Get it」僅在按下時運作，且僅在指定檔案、大小和來源後運作。檔案會先與 GitHub 提供的 SHA-256 進行比對，然後放入共用的 aGolden 工具資料夾（不會安裝在系統中）。
下載會進入共用 aGolden 工具資料夾內的 .downloads 資料夾，每次下載後會清空。每個工具也有一個 **Its website** 按鈕。

使用 **Get it** 取得的工具會保存在一個資料夾中，`%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`)。其他 aGolden 應用程式使用相同的資料夾，因此在其中一個應用程式中取得的工具，其他應用程式也能找到：一次取得即可。它會先搜尋此資料夾，然後搜尋您選擇的檔案、標準安裝資料夾和 PATH。

已經在其他地方有工具了嗎？應用程式也會在標準安裝資料夾（從最新版本開始）、winget、Chocolatey 和 Scoop 的資料夾以及您的 PATH 中找到它。或者，按下 **Choose a file…** 指向您的副本（僅在此裝置上記憶；**Forget my choice** 會撤銷它）。它永遠不會搜尋其他應用程式的資料夾。如果缺少工具，Record GIF 和編輯器會說明缺少哪一個，而不是失敗。

## 請勿以系統管理員身分執行

aGoldenCapture 不需要系統管理員權限，且 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 已不再提供以系統管理員身分開啟它的選項。如果您自行以這種方式開啟它（右鍵點擊 → 以系統管理員身分執行），**錄製影片或 GIF 將無法正常運作**：Windows 會拒絕將螢幕交給以系統管理員身分執行的程式的錄製器（這是應用程式構建所使用的引擎限制；螢幕截圖不受影響）。如果發生這種情況，應用程式會提示您關閉它，以正常方式開啟，然後再次錄製。當截圖按程式排序時，本身以系統管理員身分執行的程式會以其檔案名稱命名。

## Install

從 [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases) 下載最新檔案：

- **Windows:** `aGoldenCapture.exe` (無需安裝)。
- **Linux:** `aGoldenCapture.AppImage`：允許它作為程式執行（`chmod +x`），然後啟動它。

應用程式僅在您要求時檢查更新（設定 → 檢查更新），或者如果您開啟該選項，則每次開啟時檢查。它找到的新版本僅在您按下「更新」時安裝，除非您開啟 **立即安裝當我按下檢查更新時**（設定 → 更新，預設關閉）。

`.exe` 和 `AppImage` 可以在您放置它們的任何資料夾中執行，並且您可以隨時移動它們：應用程式儲存的內容在其自己的資料夾中（請參閱 [Where it keeps things](#where-it-keeps-things)），永遠不會與其放在一起。

## 它透過網路傳送什麼

本身：什麼都不傳送。它開啟時不會從網路載入任何內容（拼寫檢查器已關閉）。您的螢幕截圖和錄影永遠不會離開您的電腦。**螢幕上的文字**使用 Windows 自身的文字辨識功能，而**讀取 QR 碼**使用應用程式內建的 QR 碼讀取器：兩者僅在您的電腦上運作，且永遠不會上網（包含連結的 QR 碼僅在您點擊其通知時才會開啟）。

- **✨ Claude**（僅限您開啟、新增您的金鑰並在編輯器中使用時）：編輯器中的圖片（縮小後）以及您提出的問題會連同您的金鑰一起傳送到 Anthropic 的 API。
- **取得**（僅限您按下並確認時）：會向該工具的 GitHub 發布頁面（api.github.com）要求最新的版本，然後下載該檔案。
- **檢查更新：** 會向此儲存庫的發布頁面要求最新的版本。
- **其網站：** 在您點擊時，會在您的瀏覽器中開啟該工具的網站。
- **aGoldenHub 卡片和橫條**（設定 → aGoldenHub）：卡片會顯示其他公開的 aGolden 應用程式，並提供指向 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的連結；**在應用程式底部顯示 aGoldenHub 橫條**（預設關閉）會新增一個瀏覽這些應用程式的橫條。兩者都是純連結：在您點擊其中一個連結之前，不會載入或傳送任何內容。

## 檔案儲存位置

- **Windows:** 應用程式的所有資料都儲存在您 Windows 帳戶中的一個資料夾中，`C:\Users\<you>\aGolden\aGoldenCapture`：
  `Settings`（其設定、歷史記錄、未完成編輯的草稿、如果您新增一個則為您的 Claude API 金鑰）、`Files`（您的截圖，除非您在「設定」→「檔案」中選擇另一個資料夾），以及如果應用程式需要輔助程式，則為 `bin`（每次啟動前都會針對其 SHA-256 進行檢查；沒有任何程式從臨時資料夾執行）。只有您的帳戶可以開啟它，因此共享電腦上的每個帳戶都有自己的資料夾。
- **Linux:** 與 Windows 相同，位於 `~/aGolden/aGoldenCapture`。
- **.exe（或 AppImage）可以放在任何資料夾中**，您可以隨時移動它：沒有任何東西依賴於它的位置。它永遠不會
  自行移動。
- **從舊版本升級：** 其設定會從 `%APPDATA%\aGoldenCapture`（Linux `~/.config/aGoldenCapture`）移至此處；
  只有在檢查複製完成後才會移除舊資料夾。舊版本使用的檔案資料夾如果仍然包含檔案，則會繼續使用（沒有任何東西自行移動）。**設定 → 檔案** 會將該資料夾顯示為 *(舊版預設，仍在使用的資料夾)*，並帶有一個 **移動到 aGolden 資料夾** 按鈕：它會詢問是否要移動應用程式在此處儲存的截圖（**移動它們** / **保留在原處**；該資料夾中的其他任何內容都保持不變），然後新的截圖將儲存到 `Files` 資料夾。
- **金鑰（您的 Claude API 金鑰）會加密儲存：** 在 Windows 上使用 Windows 對您帳戶的保護（DPAPI），在 Linux 上則儲存在
  系統金鑰環中（沒有金鑰環：僅在應用程式執行期間，因此您下次需要重新輸入）。
  舊版本儲存在純文字中的金鑰會在第一次讀取時進行加密。

**設定 → 檔案 → 變更…** 選擇另一個資料夾；**使用預設值** 會返回預設資料夾。當您變更時，應用程式會詢問是否要移動已儲存的內容：只有它在那裡儲存的截圖（歷史記錄中的截圖）會移動；該資料夾中的其他任何內容都保持不變，如果沒有自己的內容，則不會詢問任何問題。設定 → **此應用程式的資料夾** → **開啟** 會顯示應用程式本身的位置。

## 它在您的電腦上寫入的內容

在應用程式執行時，它大約每兩秒鐘會在其自己的 `Settings` 資料夾中尋找兩個小筆記檔案：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式之前留下，或當您選擇其 **強制關閉** 時（開啟的副本會以正常方式退出），以及 `raise.txt`，由 aGoldenHub 在您點擊應用程式時留下，而該應用程式已經開啟（它會移到前景）。該應用程式會刪除筆記且不從中讀取任何內容；它也會在啟動時刪除剩餘的筆記。任何內容都不會上傳到網路上。

您的截圖位於 C:\Users\<you>\aGolden\aGoldenCapture\Files（Linux：~/aGolden/aGoldenCapture/Files；或您選擇的資料夾；僅在 **將其保留在截圖
資料夾中**開啟時截圖）；在它的 `Settings` 資料夾中：它的設定、歷史記錄清單、未完成編輯的草稿、您的
Claude API 金鑰（僅在您新增一個時），以及您使用「選擇檔案…」選擇的工具的位置；在製作 GIF 或編輯時，一個
屬於它的臨時資料夾，完成後會刪除；工具下載位於共享 aGolden 工具資料夾內的一個 .downloads 資料夾中（每次下載後清空）。

**對 Windows 的變更（Windows 11，僅限於「設定」→「熱鍵」→「接管列印螢幕鍵」開啟時）：** 在您自己的帳戶設定中一個值，`HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`，使用 Windows 自己的 `reg.exe` 設定為 0。它之前的狀態會被保留，並在您關閉開關、以及透過「重置」和「解除安裝」時恢復。如果您在開關開啟時手動刪除應用程式，請先關閉開關，或自行將該值設定回去（Windows 設定 → 輔助使用 → 鍵盤 → *使用列印螢幕鍵開啟螢幕截圖*）。

**它啟動的程式（新增）：** `reg.exe`（僅用於該開關：讀取、設定或移除該值）。它的輔助程式也會告訴 Windows 設定已變更，因此列印螢幕會立即跟隨。

## 彈出視窗和命令視窗

每個問題和訊息都是應用程式自己的彈出視窗，具有其獨特的外觀。 命令視窗僅在兩種情況下顯示，並且應用程式內彈出視窗會先告知其作用：在更新安裝時（**更新至 v…**、**強制更新** 或 **按下「檢查更新」時立即安裝**：Windows 自己的命令提示字元會等待應用程式關閉，將新版本置換舊 .exe，重新開啟應用程式並自行關閉），以及在「危險區域」中進行 **重置應用程式** / **解除安裝** 操作（在應用程式關閉後完成任務）。

**強制關閉**（當您開啟第二個副本時，而第一個副本已開啟時提供）：如果開啟的副本以系統管理員身分執行，且 Windows 拒絕關閉它，則會出現彈出視窗告知您並先詢問。 只有在按下 **是** 之後，應用程式才會一次性啟動 Windows PowerShell，且不顯示視窗，以向 Windows 請求系統管理員權限（Windows 會顯示自己的問題）並關閉該副本；不會執行任何其他操作。 **否** 將保持所有內容不變。

**確認退出…？** 提示（當 **退出前詢問** 已開啟時）有一個 **不再詢問** 核取方塊：勾選它並按下 **退出** 會關閉 **退出前詢問**，而「設定」則會將其重新開啟。 沒有其他彈出視窗具有此核取方塊；「危險區域」以及任何移動或刪除檔案的操作都會每次詢問。

## 親自驗證

- **程式碼：** 應用程式執行的所有內容都位於此儲存庫中 (`desktop/` 和 `web/`)。
- **由 GitHub 建構：** 每個版本都是由 GitHub Actions 從此程式碼 ([`.github/workflows/build.yml`](.github/workflows/build.yml)) 建構而成，在 GitHub 自己的機器上 (Windows 和 Linux)；沒有任何手動上傳。每個版本都會命名提交並連結到確切的建構。
- **簽署證明：** GitHub 會簽署記錄，指出哪個建構產生了每個檔案。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 和 VirusTotal：**每次發布都會列出每個文件的 SHA-256 並鏈接到其 VirusTotal 掃描（約 70 個防病毒引擎）。
- **沒有日誌伺服器：**該應用程式沒有向任何地址發送日誌或報告。

## 移除它

> ⚠️ **重置應用程式**和**解除安裝**無法撤銷：它們會刪除您的截圖歷史記錄、未完成編輯的草稿和設定，以及您的 Claude API 金鑰。**您保存的文件會保留**，除非您勾選下面的框。

**從應用程式：**設定 → **危險區域**（深紅色，摺疊直到您打開它）。按一下按鈕 3 次，然後應用程式會再次詢問並顯示哪些內容會被刪除以及哪些內容會保留；除非您說「是」，否則不會發生任何情況。

- **重置應用程式**會清空其 `Settings` 資料夾並重新開啟它。
- **解除安裝**會移除其 `Settings` 和 `bin`、其捷徑以及與 Windows 一起啟動（Linux：登入時），然後會告訴您
  .exe 文件的位置（只有當它位於應用程式資料夾內時才會被刪除；否則請自行刪除）。
  **您保存的截圖會保留**，除非您勾選**同時刪除我的保存文件（N 個文件，X MB）**（預設未勾選）。您自己選擇的資料夾始終會保留。應用程式的資料夾只有在其中沒有任何內容時才會被刪除。
- 這兩者都會將 Windows 的 *使用列印螢幕鍵開啟螢幕截圖* 設定恢復到原始狀態，如果應用程式更改了它。

**手動操作：**

**Windows：**關閉它（包括從系統匣），然後刪除您放置的 `aGoldenCapture.exe`，然後刪除 `C:\Users\<您>\aGolden\aGoldenCapture`
（其 `Files` 資料夾包含您保存的內容：如果您需要它，請保留它）。如果您開啟了 *與 Windows 一起啟動*，請先關閉它。如果您開啟了 *接管列印螢幕鍵*，請先關閉它。您透過 *取得它* 獲得的工具位於 `%LOCALAPPDATA%\aGolden tools`（其他 aGolden 應用程式也使用它們：只有在沒有任何應用程式需要它們時才刪除它）。

**Linux：**關閉它（包括從系統匣），然後刪除 `aGoldenCapture.AppImage`，然後刪除 `~/aGolden/aGoldenCapture`。如果您開啟了 *登入時啟動*，
請先關閉它（或刪除其在 `~/.config/autostart` 中的文件）。儲存在您的系統金鑰環中的金鑰將保留在那裡，直到您使用桌面金鑰環應用程式刪除它。工具位於 `~/.local/share/aGolden tools`。

## 授權

ffmpeg 和 gifski 不是應用程式的一部分：您需要從其各自的開發者處自行獲取它們，並受其各自的授權條款約束（ffmpeg：BtbN 建置中的 GPL；gifski：AGPL-3.0）。當其下載包含授權檔案時，工具的授權檔案會保存在應用程式資料夾中。

## 變更內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。

## 授權

MIT，詳見 [LICENSE](LICENSE)（ffmpeg 和 gifski 擁有各自的授權，詳見上方）。這是一個個人愛好專案，按現狀提供，不提供任何保固。
