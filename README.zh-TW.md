<!-- source-sha256: 9c4f0a62793081786f3f9a848f2dee94fd544ee220d5734231cb7138d6b802ca -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCapture" width="100%"></p>

# aGoldenCapture

截圖、螢幕錄影與編輯器，風格類似 ShareX。適用於 Windows 和 Linux。所有內容都保留在您的
電腦上：不會上傳任何資料。

- **截圖：** 區域（拖曳選取範圍；在 Windows 上，點擊視窗後選取範圍會自動貼合該視窗）、固定區域（每次都是同一個範圍）、目前活動視窗（Windows）、全螢幕，或從剪貼簿。放大鏡會顯示精確的像素。
- **錄製** 螢幕或某個區域為 MP4 影片（若開啟，會包含電腦聲音），可暫停和繼續，或 **錄製 GIF**：錄製內容會在您的電腦上轉換為 GIF。
- **讓 aGoldenCapture 不出現在截圖中**（設定 → 錄製，預設為關閉）：類似 OBS，視窗保持開啟但絕不出現在截圖或錄製中，也不會在其他應用程式的截圖或螢幕分享中出現。此版本在首次開啟時會將其關閉一次，即使您之前已開啟。
- **工具：** 取色（複製其代碼）、讀取 QR 碼、從螢幕提取文字（Windows 自有的文字識別功能，僅限 Windows）。
- **編輯器：** 裁剪、箭頭、直線、方框、圓形、筆、螢光筆、文字、編號步驟、模糊和像素化，支援圖層、復原和重做。然後可以儲存、另存為、複製，或釘選（使其保持在所有視窗之上）。
- **影片 / GIF 編輯器：** 將錄製內容剪輯成片段，移除或重新排序，裁剪、調整大小、調整速度、倒放，有聲或無聲，然後儲存 MP4 或 GIF 副本（原始檔案永遠不會被修改）。
- **歷史紀錄** 列出在此電腦上截取的內容，並提供草稿供您稍後完成已儲存的編輯。**搜尋我截圖中的文字**（Windows，預設為關閉）：Windows 自有的文字識別功能會在此電腦上對每張圖片進行一次讀取，因此歷史紀錄的搜尋功能可以根據圖片內容找到它們。
- **捲動截圖（Windows）：** 選取一個區域，按下開始，應用程式會自動在該區域上滾動滑鼠滾輪，並將視圖合併為一張長圖（它永遠不會發送按鍵或點擊）。
- **全螢幕：** 將所有螢幕合併為一張圖片，或您選擇的監視器（或滑鼠所在的監視器）。
- **錄製：** 您的麥克風（與電腦聲音混合）和您的網路攝影機顯示在圓形氣泡中，兩者預設為關閉；可移動和調整錄製區域的大小。
- **美化**（背景、周圍留白、圓角、陰影、邊框）和**指出**（聚光燈、放大鏡）在編輯器中。
- **全頁（Brave 和其他 Chromium 瀏覽器，預設為關閉）：** 瀏覽器擴充功能繪製整個網頁並將其交給應用程式。設定 → 瀏覽器擴充功能（全頁）→ **讓瀏覽器擴充功能將頁面交給應用程式** 預設為關閉；開啟後，應用程式會將擴充功能寫入 `C:\Users\<you>\aGolden\aGoldenCapture\extension` 並僅在此電腦上監聽（`127.0.0.1`，埠號 47613–47616 或任一可用埠號），僅使用應用程式提供的金鑰從擴充功能擷取圖片。您需要自行載入它（brave://extensions → 開發者模式 → 載入未封裝的擴充功能）。
- **備份（選填，預設為關閉）：** 將此應用程式的設定複製到您選擇的位置：資料夾（OneDrive、Google Drive 和 Dropbox 資料夾也可用）、USB 隨身碟，或 WebDAV / Nextcloud（您輸入的地址）。您的金鑰僅在您使用密碼鎖定時才會包含在副本中（AES-256-GCM）。
- **設定 → 日誌：** 應用程式僅在此電腦上保留一份簡短的自身錯誤清單（`Settings\logs\errors.txt`，最大 512 KB）；不會發送任何內容。**匯出我的日誌** 會儲存一份副本，其中包含您的使用者名稱、此電腦的名稱、您的主資料夾，並移除電子郵件和網路地址以及金鑰，並在您儲存前顯示該副本。
- **✨ AI（選填，預設為關閉：設定 → AI/網路 預設為關閉）。** 在編輯器中：複製圖片中的文字、翻譯、解釋、命名，或 **隱藏個人資訊**（模糊處理它找到的姓名、電子郵件、數字和臉部）。由誰回答由您決定：**Claude**（您自己的金鑰，`api.anthropic.com`）、**OpenRouter**（您自己的金鑰，`openrouter.ai`；免費模型由可能保留您發送內容的提供者運行，卡片上會說明）、**其他服務**（您輸入的任何 OpenAI 相容地址和金鑰）或 **在此 PC 上**（Ollama 位於 `127.0.0.1:11434`：沒有任何內容離開您的電腦）。每張卡片都會說明資料去向和發送內容。
- **AI 在您想要之前不會顯示。** 設定 → **顯示 AI 功能** 預設為關閉：在開啟之前，應用程式中任何地方都不會顯示與 AI 相關的內容，所有 AI 設定均為關閉，且永遠不會向 AI 發送任何內容。
- **預設沒有任何功能開啟。** 設定中的每個開關預設為關閉，且未設定任何熱鍵：請在設定 → 熱鍵中選擇您的熱鍵（例如區域截圖使用 `Ctrl+PrintScreen`）。
- **截圖去向：** 當所有「截圖後」開關均為關閉時，應用程式視窗會彈出，新的截圖位於 **最新** 和 **歷史紀錄** 中，標記為「未儲存」，並帶有 **儲存** 按鈕。未儲存的截圖會在應用程式關閉時被刪除；開啟 **儲存在截圖資料夾中** 可保留所有截圖（位於截圖資料夾中：C:\Users\<you>\aGolden\aGoldenCapture\Files）。

在 Windows 11 上，如果 `PrintScreen` 熱鍵開啟了 Windows 自帶的「截圖工具」，設定會提供選項將該鍵交由 aGoldenCapture 處理（這會關閉 設定 → 輔助功能 → 鍵盤 → 「使用列印螢幕鍵開啟螢幕擷取」）。
**設定 → 熱鍵 → 接管列印螢幕鍵**（Windows 11，預設為關閉）會永久執行此操作：它會關閉相同的 Windows 設定（透過 `reg.exe`，在您自己的帳戶設定中），並讓普通的列印螢幕鍵執行您所選擇的功能（預設為擷取區域）。該設定的原始狀態會被保留，並在您關閉開關、執行重設或解除安裝時恢復。每次變更該設定時，都會通知 Windows 鍵盤設定已變更（與 Windows 自帶設定頁面發送的訊息相同，由應用程式的輔助程式發送），因此列印螢幕鍵會立即生效；如果 Windows 的工具仍然開啟（或無法恢復），請登出 Windows 並重新登入一次。當 aGoldenCapture 未在執行時，列印螢幕鍵不會有任何反應。下方的 **開啟 Windows 設定** 會開啟 Windows 設定的該頁面，供您自行切換或檢查。
**設定 → 熱鍵 → 重設擷取鍵** 適用於擷取鍵不再有任何反應的情況：它會停止卡住的擷取（絕不會中斷進行中的錄製）並重新取得鍵盤控制，無需關閉應用程式。應用程式也會自動執行此操作：當按下擷取鍵且擷取已卡住 20 秒（螢幕上無選擇器、無錄製）時，會放棄卡住的擷取並開始新的擷取；無法取得的鍵會每 15 秒重新請求一次。已開啟的選擇器或進行中的錄製絕不會因此被中斷。兩者都不會儲存或傳送任何資料。
在 Linux 上，某些桌面環境（大多數 Wayland 環境）不允許應用程式在未經詢問的情況下使用熱鍵或擷取螢幕：請使用應用程式內的按鈕，或系統匣圖示。

## 語言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 種語言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、Українська、Türkçe、日本語、한국어、簡體中文 和 繁體中文。除 English 外的語言皆由本地 AI 模型翻譯並經過檢查：少數行可能仍為 English 或讀起來略顯生硬。歡迎提出修正（開啟一個 issue）。

應用程式會以裝置的語言開啟（若該語言可用），否則預設為英文。**設定 → Language** 隨時可變更：這是一個可摺疊的選單，內含搜尋框，每種語言皆以其自身名稱顯示。所有文字皆內建於應用程式中（`web/lang/`）：不會進行線上翻譯，也不會下載任何內容。

## 特別感謝

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人類大腦、測試與點子
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人類大腦、測試與點子
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人類大腦、測試與點子
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人類大腦、測試與點子

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="截圖"></a><br><b>截圖</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="設定 （全部關閉，無快捷鍵，虛構路徑）"></a><br><b>設定 （全部關閉，無快捷鍵，虛構路徑）</b></td></tr>
</table>

<sub>以下截圖為使用此程式碼所製作的應用程式自身介面，於預覽模式下擷取。所顯示的路徑與檔案皆為虛構（`C:\Users\You\…`）。</sub>

## 首次啟動

第一次開啟應用程式時（以及更新後一次），簡短的**開始設定**會逐一引導您完成每個設定項目，一次顯示一個畫面。除非您進行變更，否則不會有任何改變；**略過開始設定**會保持所有設定不變，而透過「設定 → 開始設定 → **再次執行開始設定**」可再次顯示該流程。**結束前詢問**（位於設定中，預設為關閉）會讓關閉按鈕（X）與「結束」操作在執行前先進行詢問。

## 工具

截圖不需要其他東西。**錄製 GIF** 和 **影片 / GIF 編輯器** 使用兩個免費工具，列於
**設定 → 工具** 中，並顯示是否找到它們以及它們的用途：

- **ffmpeg**（這兩者所需）。在 Windows 上，**取得** 會下載 BtbN 的 ffmpeg 建置版本
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds))。在 Linux 上，使用 `sudo apt install ffmpeg` 安裝它。
- **gifski**（選用，可產生外觀最佳的 GIF；若沒有它，ffmpeg 會來製作）。**取得**（Windows 和 Linux）會
  從 [gifski's GitHub releases](https://github.com/ImageOptim/gifski) 下載它。

**取得** 僅在您按下它時運作，且僅在指定檔案名稱、大小以及來源之後。檔案會先與 GitHub 提供的 SHA-256 校驗值進行比對，然後放入共用的 aGolden 工具資料夾（系統中不會安裝任何東西）。
下載內容會進入共用 aGolden 工具資料夾內的 .downloads 資料夾，每次下載後會清空。每個工具也有一個 **官方網站** 按鈕。

透過 **取得** 獲得的工具會儲存在同一個資料夾中，`%LOCALAPPDATA%\aGolden tools`（Linux：`~/.local/share/aGolden tools`）。其他 aGolden 應用程式使用相同的資料夾，因此在其中一個應用程式中取得的工具會被其他應用程式找到：只需取得一次。系統會優先在此資料夾中查找，然後是您選擇的檔案、常見的安裝資料夾以及 PATH。

已經在其他地方擁有工具嗎？應用程式也會在其常見安裝資料夾中（優先最新版本）、winget、Chocolatey 和 Scoop 的資料夾中，以及您的 PATH 上找到它。或者按下 **選擇檔案…** 指向您的副本（僅在此裝置上記住；**忘記我的選擇** 可取消它）。它從不在其他應用程式自己的資料夾中查找。如果缺少某個工具，錄製 GIF 和編輯器會指出是哪一個，而不是直接失敗。

## 請勿以管理員身分執行

aGoldenCapture 不需要管理員權限，且 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 不再提供以管理員身分開啟的選項。若您自行如此操作（右鍵 → 以管理員身分執行），**錄製影片或 GIF 將無法運作**：Windows 拒絕將畫面交給以管理員身分執行的程式之錄製器（這是該應用程式所基於之引擎的限制；截圖不受影響）。當此情況發生時，應用程式會顯示提示：請關閉它，以正常方式重新開啟，然後再次錄製。當擷取內容依程式分類時，本身以管理員身分執行的程式會以其檔案名稱顯示。

## 安裝

從 [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases) 下載最新的檔案：

- **Windows：** `aGoldenCapture.exe`（無需安裝）。
- **Linux：** `aGoldenCapture.AppImage`：允許其作為程式執行（`chmod +x`），然後啟動它。

應用程式僅在您要求時（設定 → 檢查更新）或每次開啟時（若已開啟該選項）才會檢查更新。找到的新版本僅在您按下「更新」時才會安裝，除非您開啟了 **按下「檢查更新」時立即安裝**（設定 → 更新，預設為關閉）。

.exe 和 AppImage 可從您放置它們的任何資料夾執行，且隨時可以移動：應用程式保留的內容位於其自身的資料夾中（請參閱 [它存放資料的位置](#where-it-keeps-things)），絕不會存放在旁邊。

## 它透過網路傳送什麼

本身：什麼都沒有。開啟時不會從網路載入任何內容（拼字檢查已關閉）。您的螢幕截圖與
錄製內容絕不會離開您的電腦。**螢幕文字** 使用 Windows 內建的文字辨識功能，而 **讀取 QR 碼**
則使用應用程式內建的 QR 解碼器：兩者都僅在您的電腦上運作，絕不會連線至網路（若 QR 碼中包含連結，
只有在您點擊其通知時才會開啟該連結）。

- **✨ AI**（僅當您選擇其中一個、新增其金鑰，並在編輯器中使用時）：編輯器中的圖片（已縮小）以及您提出的問題會傳送至您選擇的 AI：`api.anthropic.com`（Claude）、`openrouter.ai`（OpenRouter）、您輸入的地址（其他服務），或不會離開此電腦的任何地方（本機，`127.0.0.1:11434`）。**測試** 與 **重新整理** 會向該服務請求其模型清單。
- **備份至 WebDAV / Nextcloud（僅當您新增該位置時）：** 設定副本會傳送至您輸入的地址，並附上您提供的使用者名稱與應用程式密碼。
- **完整頁面：** 並非透過網路：當開關開啟時，應用程式會在本機的 `127.0.0.1` 上監聽您自己瀏覽器中的擴充功能，僅限於此電腦。
- **取得**（僅當您按下並確認同意時）：會向該工具的 GitHub 發布頁面（api.github.com）請求最新版本，然後下載該單一檔案。
- **檢查更新：** 會向此儲存庫的發布頁面請求最新版本。
- **官方網站：** 會在您的瀏覽器中開啟該工具的網站，僅在您點擊時才會執行。
- **aGoldenHub 卡片與列**（設定 → aGoldenHub）：卡片會顯示其他公開的 aGolden 應用程式之一，並附有連結至
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在應用程式底部顯示 aGoldenHub 列**（預設為關閉）會新增一個可瀏覽這些應用程式的列。兩者都是
  純連結：在您點擊其中一個之前，不會載入或傳送任何內容。

## 資料存放位置

- **Windows:** 應用程式儲存的所有內容都位於您 Windows 帳戶下的單一資料夾中，路徑為 `C:\Users\<you>\aGolden\aGoldenCapture`：
  `Settings`（其設定、歷史紀錄清單、未完成編輯的草稿、若您新增的 AI 金鑰、位於 `logs` 中的錯誤清單，以及儲存在此電腦上的備份副本）、`extension`（僅在開啟 Full 頁面開關時存在）、`Files`（您的截圖，除非您在 設定 → 檔案 中選擇其他資料夾），以及若應用程式需要輔助程式，則為 `bin`（每次啟動前都會比對其 SHA-256；不會從暫存資料夾執行任何內容）。只有您的帳戶可以開啟它，因此在共用電腦上，每個帳戶都有各自獨立的資料夾。
- **Linux:** 相同結構，位於 `~/aGolden/aGoldenCapture`。
- **.exe（或 AppImage）可以放在任何資料夾**，您可以隨時移動它：沒有任何內容依賴其位置。它不會自行移動。
- **從早期版本升級：** 其設定會從 `%APPDATA%\aGoldenCapture`（Linux 為 `~/.config/aGoldenCapture`）一次性遷移至此；只有在副本檢查通過後，才會移除舊資料夾。早期版本使用且仍包含檔案的檔案資料夾會繼續使用（沒有任何內容會自行移動）。**設定 → 檔案** 會將該資料夾顯示為 *(較舊的預設值，仍在使用中)*，並附有一個 **移至 aGolden 資料夾** 按鈕：它會詢問是否要移動應用程式儲存在該處的截圖（**移動它們** / **留在原處**；該資料夾中的其他任何內容都會保留），之後新的截圖將存入 `Files`。
- **金鑰（您的 AI 金鑰）會以加密方式儲存：** 在 Windows 上使用 Windows 針對您帳戶的保護機制（DPAPI），在 Linux 上使用系統金鑰環（若無金鑰環：僅在應用程式運行期間有效，因此下次您需要重新輸入）。早期版本以純文字儲存的金鑰，會在首次讀取時被加密。

**設定 → 檔案 → 變更…** 可選擇其他資料夾；**使用預設值** 則返回預設設定。當您變更設定時，應用程式會詢問是否要移動已儲存的內容：僅移動應用程式儲存在該處的截圖（即其 歷史紀錄 中的項目）；該資料夾中的其他任何內容都會保留，且若沒有屬於應用程式自身的內容，則不會詢問。設定 → **此應用程式的資料夾** → **開啟** 會顯示應用程式本身的位置。

## 它會寫入你電腦上的內容

當應用程式執行時，它大約每秒檢查兩次其自身 `Settings` 資料夾中的兩個小型備註檔案：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式之前留下，或當您選擇此應用程式的第二個副本的 **Force close** 時留下（已開啟的副本則以正常方式結束），以及 `raise.txt`，由 aGoldenHub 在您點擊該應用程式（當它已開啟時）時留下（它會置前顯示）。應用程式會刪除該備註，但不會從中讀取任何內容；它也會在啟動時刪除遺留的備註。沒有任何資料會上傳到線上。

您的截圖位於 C:\Users\<you>\aGolden\aGoldenCapture\Files（Linux：~/aGolden/aGoldenCapture/Files；或您選擇的資料夾；僅當 **Keep it in the captures
folder** 開啟時才儲存截圖）；在其 `Settings` 資料夾中：其設定、歷史記錄清單、未完成編輯的草稿、您的 AI 金鑰（僅在您添加任何金鑰時）、其錯誤清單（`logs\errors.txt`），以及您使用 選擇檔案… 選擇的工具位置；當正在製作 GIF 或編輯時，一個專屬的暫存資料夾，完成後會刪除；工具下載位於共用的 aGolden 工具資料夾內的 .downloads 資料夾中（每個下載完成後會清空）。

**對 Windows 的變更（僅限 Windows 11，且 設定 → 熱鍵 → 接管列印螢幕鍵 開啟時）：** 您自己帳戶設定中的一個值，`HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`，使用 Windows 自帶的 `reg.exe` 設為 0。之前的值會被保留，並在您關閉開關時、以及透過 Reset 和 Uninstall 時恢復。如果您在開關開啟時手動刪除應用程式，請先關閉開關，或自行將該值設回（Windows 設定 → 輔助功能 → 鍵盤 → *使用列印螢幕鍵開啟螢幕擷取*）。

**它啟動的程式（新增）：** `reg.exe`（僅限該開關：讀取、設定或移除該單一值）。其自身的輔助程式也會通知 Windows 該設定已變更，因此列印螢幕鍵會立即跟隨。

## 彈出視窗與命令視窗

每個問題與訊息都是應用程式本身的彈出視窗，並具有其獨特的外觀。命令視窗僅在兩種情況下顯示，且應用程式內的彈出視窗會先說明其用途：當正在安裝更新時（**Update to v…**、**Force update**，或**Install right away when I press Check for updates**：Windows 自身的命令提示字元會等待應用程式關閉，將新版本置換舊的 .exe，重新開啟應用程式並自行關閉），以及在危險區域中的 **Reset the app** / **Uninstall**（在應用程式關閉後完成作業）。

**Force close**（當已開啟一份副本時再開啟第二份副本時會提供此選項）：如果已開啟的副本是以管理員身分執行，且 Windows 拒絕關閉它，彈出視窗會說明此情況並先詢問。只有在按下 **Yes** 後，應用程式才會啟動一次 Windows PowerShell（無視窗），向 Windows 請求管理員權限（Windows 會顯示其自身的詢問）並關閉該副本；不會執行任何其他操作。**No** 則保持現狀。

**Quit …?** 詢問（在 **Ask before quitting** 開啟時顯示）有一個 **Don't ask again** 方框：勾選它並按下 **Quit** 會關閉 **Ask before quitting**，而設定會將其重新開啟。其他彈出視窗沒有此類方框；危險區域以及任何移動或刪除檔案的操作都會每次詢問。

## 自行驗證

- **程式碼：** 應用程式執行的所有內容皆位於此儲存庫（`desktop/` 與 `web/`）。
- **由 GitHub 建置：** 每個版本皆由 GitHub Actions 根據此程式碼（[`​.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的機器上（Windows 與 Linux）進行建置；沒有任何檔案是手動上傳的。每個版本都會標註 commit 並連結至確切的建置。
- **簽署證明：** GitHub 會簽署記錄，說明哪個建置產生了每個檔案。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 與 VirusTotal：** 每個版本都會列出每個檔案的 SHA-256，並連結其 VirusTotal 掃描結果（約 70 個防毒引擎）。
- **無日誌伺服器：** 此應用程式沒有用於傳送日誌或報告的地址。

## 移除它

> ⚠️ **Reset the app** 與 **Uninstall** 無法復原：它們會刪除您的截圖歷史記錄、未完成的編輯草稿及其設定，包括您的 Claude API 金鑰。**您儲存的檔案會保留**，除非您勾選下方的選項。

**從應用程式內：** Settings → **Danger zone**（深紅色，預設摺疊，需展開）。連按按鈕 3 次，然後應用程式會再次詢問並顯示精確說明哪些內容會被移除、哪些會保留；除非您選擇「是」，否則不會有任何動作。

- **Reset the app** 會清空其 `Settings` 資料夾並重新開啟它。
- **Uninstall** 會移除其 `Settings` 與 `bin`、捷徑以及隨 Windows 啟動的設定（Linux：登入時啟動），然後告訴您 .exe 的位置（僅當它位於應用程式資料夾內時才會一併刪除；否則請自行刪除）。**您儲存的截圖會保留**，除非您勾選 **Also delete my saved files (N files, X MB)**（預設未勾選）。您自行選擇的資料夾永遠會保留。應用程式資料夾僅在裡面沒有剩餘內容時才會被移除。
- 兩者都會先還原 Windows 的 *Use the Print screen key to open screen capture* 設定（如果應用程式曾修改過它）。

**手動操作：**

**Windows：** 關閉它（包括從系統匣關閉），並刪除您放置的 `aGoldenCapture.exe`，然後刪除 `C:\Users\<you>\aGolden\aGoldenCapture`（其 `Files` 資料夾包含您儲存的內容：若想保留請保留）。如果您開啟了 *Start with Windows*，請先關閉它。如果您開啟了 *Take over the Print screen key*，也請先關閉它。透過 *Get it* 取得的工具位於 `%LOCALAPPDATA%\aGolden tools`（其他 aGolden 應用程式也會使用它們：僅當沒有應用程式需要它們時才刪除）。

**Linux：** 關閉它（包括從系統匣關閉），並刪除 `aGoldenCapture.AppImage`，然後刪除 `~/aGolden/aGoldenCapture`。如果您開啟了 *Start when I sign in*，請先關閉它（或刪除 `~/.config/autostart` 中的相關檔案）。儲存在系統金鑰環中的金鑰會保留在那裡，直到您使用桌面環境的金鑰環應用程式將其移除。工具位於 `~/.local/share/aGolden tools`。

## 授權條款

ffmpeg 和 gifski 並非本應用程式的一部分：您需自行從其原始開發者處取得，並遵循各自的授權條款
（ffmpeg：BtbN 的建置版本採用 GPL；gifski：AGPL-3.0）。若工具的下載包中包含授權檔案，該檔案將保留在應用程式資料夾中，與該工具相鄰。

## 變更內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。在應用程式中：**設定 → 提出建議或回報錯誤**（會開啟此頁面；應用程式本身不傳送任何內容）。

## 授權

MIT，請參閱 [LICENSE](LICENSE)（ffmpeg 和 gifski 各有其授權條款，見上方）。此為業餘專案，按原樣提供，不附任何保證。
