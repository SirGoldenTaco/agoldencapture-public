<!-- source-sha256: 9c4f0a62793081786f3f9a848f2dee94fd544ee220d5734231cb7138d6b802ca -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCapture" width="100%"></p>

# aGoldenCapture

Ekran görüntüleri, ekran kayıtları ve bir düzenleyici; ShareX tarzında. Windows ve Linux için. Her şey bilgisayarınızda kalır: hiçbir şey yüklenmez.

- **Yakala:** bir bölge (bir alanı sürükleyin; Windows'ta bir pencereye tıklayın ve seçim ona kilitlenir), sabit bir bölge (her seferinde aynı alan), aktif pencere (Windows), tam ekran veya panodan. Bir büyüteç tam pikseli gösterir.
- Ekranı veya bir alanı MP4 video olarak **kaydet** (açarsanız bilgisayarın sesiyle birlikte), duraklatın ve devam ettirin veya **GIF kaydet**: kayıt bilgisayarınızda bir GIF'e dönüştürülür.
- **aGoldenCapture'ı yakalamalardan dışarıda tut** (Ayarlar → Kayıt, başlangıçta kapalı): OBS gibi, pencere açık kalır ama ekran görüntülerinde veya kayıtlarda asla görünmez, diğer uygulamaların yakalamalarında veya ekran paylaşımlarında da görünmez. Bu sürüm, ilk açıldığında bir kez kapatır, açık olsa bile.
- **Araçlar:** bir renk seçin (kodunu kopyalar), bir QR kodu okuyun, ekrandan metin (Windows'un kendi metin tanıma özelliği, yalnızca Windows).
- **Düzenleyici:** kırpma, oklar, çizgiler, kutular, daireler, kalem, vurgulayıcı, metin, numaralı adımlar, bulanıklaştırma ve pikselleştirme, katmanlar, geri al ve yinele ile. Ardından Kaydet, Farklı Kaydet, Kopyala veya Sabitle (her şeyin üstünde tutar).
- **Video / GIF düzenleyici:** bir kaydı parçalara ayırın, kaldırın veya yeniden sıralayın, kırpın, boyutlandırın, hızlandırın, ters çevirin, sesli veya sessiz, ardından bir MP4 veya GIF kopyasını kaydedin (orijinal asla değiştirilmez).
- **Geçmiş**, bu bilgisayarda yakalanan her şeyi listeler, daha sonra bitirmek üzere kaydettiğiniz düzenlemeler için Taslaklar ile. **Ekran görüntülerimdeki kelimeleri ara** (Windows, kapalı): Windows'un kendi metin tanıma özelliği her resmi bir kez, bu bilgisayarda okur, böylece Geçmiş'in araması onları ne gösterdiklerine göre bulur.
- **Kaydırmalı yakalama (Windows):** bir alan seçin, Başlat'a basın ve uygulama fare tekerleğini kendi kendine üzerinde çevirir ve görünümleri tek bir uzun resme birleştirir (asla tuş veya tıklama göndermez).
- **Tam ekran:** tüm ekranları tek bir resimde veya seçtiğiniz monitörü (veya farenin üzerinde olduğu monitörü).
- **Kayıtlar:** mikrofonunuz (bilgisayarın sesiyle karıştırılmış) ve web kameranız yuvarlak bir baloncukta, her ikisi de kapalı; kayıt bölgesini taşıyın ve yeniden boyutlandırın.
- Düzenleyicide **Güzel hale getir** (bir arka plan, etrafında boşluk, yuvarlatılmış köşeler, bir gölge, bir çerçeve) ve **Vurgula** (bir spot ışığı, bir büyüteç).
- **Tam sayfa (Brave ve diğer Chromium tarayıcıları, kapalı):** bir tarayıcı eklentisi tüm bir web sayfasını çizer ve uygulamaya verir. Ayarlar → Tarayıcı eklentisi (Tam sayfa) → **Tarayıcı eklentisinin sayfaları uygulamaya vermesine izin ver** kapalı başlar; açık olduğunda, uygulama eklentiyi `C:\Users\<you>\aGolden\aGoldenCapture\extension` içine yazar ve yalnızca bu bilgisayarda dinler (`127.0.0.1`, portlar 47613–47616 veya boş bir port), yalnızca uygulamanın verdiği anahtarla eklentiden bir resim alır. Kendiniz yüklersiniz (brave://extensions → Geliştirici modu → Paketlenmemiş olarak yükle).
- **Yedekleme (isteğe bağlı, kapalı):** bu uygulamanın ayarlarının kopyalarını seçtiğiniz yerlerde: bir klasör (OneDrive, Google Drive ve Dropbox klasörleri de çalışır), bir USB anahtar veya WebDAV / Nextcloud (yazdığınız bir adres). Anahtarlarınız yalnızca bir şifreyle kilitlediğinizde bir kopyaya gider (AES-256-GCM).
- **Ayarlar → Kayıtlar:** uygulama, yalnızca bu bilgisayarda kendi hatalarının kısa bir listesini tutar (`Settings\logs\errors.txt`, en fazla 512 KB); hiçbir şey gönderilmez. **Kayıtlarımı dışa aktar**, kullanıcı adınızla, bu bilgisayarın adı, ev klasörünüz, e-posta ve internet adresleriniz ve anahtarlarınız çıkarılmış bir kopyayı kaydeder ve kaydetmeden önce gösterir.
- **✨ AI (isteğe bağlı, kapalı: Ayarlar → AI/İnternet Kapalı olarak başlar).** Düzenleyicide: bir resimdeki metni kopyala, çevir, açıkla, adlandır veya **Kişisel bilgileri gizle** (bulduğu isimleri, e-postaları, numaraları ve yüzleri bulanıklaştırır). Kimin yanıt vereceği sizin seçiminiz: **Claude** (kendi anahtarınız, `api.anthropic.com`), **OpenRouter** (kendi anahtarınız, `openrouter.ai`; ücretsiz modeller, gönderdiklerinizi saklayabilecek sağlayıcılar tarafından çalıştırılır ve kartta bu belirtilir), **Diğer hizmet** (yazdığınız herhangi bir OpenAI uyumlu adres ve anahtar) veya **Bu bilgisayarda** (Ollama `127.0.0.1:11434`'de: hiçbir şey bilgisayarınızdan çıkmaz). Her kart nereye gittiğini ve ne gönderildiğini belirtir.
- **AI, istemedikçe görünmez kalır.** Ayarlar → **AI özelliklerini göster** kapalı başlar: açana kadar, uygulamada hiçbir yerde AI hakkında hiçbir şey görünmez, tüm AI ayarları kapalıdır ve hiçbir zaman bir AI'ya hiçbir şey gönderilmez.
- **Başlangıçta hiçbir şey açılmaz.** Ayarlar'daki her anahtar kapalı başlar ve hiçbir kısayol ayarlanmaz: kendi kısayollarınızı Ayarlar → Kısayollar'da seçin (örneğin bir bölge için `Ctrl+PrintScreen`).
- **Bir ekran görüntüsünün nereye gittiği:** tüm "Ekran görüntüsü aldıktan sonra" anahtarları kapalıyken, uygulamanın penceresi açılır ve yeni ekran görüntüsü **En son** altında ve **Geçmiş**'te, "kaydedilmedi" olarak işaretlenir ve bir **Kaydet** düğmesiyle gelir. Kaydetmediğiniz bir tane, uygulama kapandığında silinir; hepsini saklamak için **Yakalamaları klasöründe sakla**yı açın (yakalamalar klasöründe: C:\Users\<you>\aGolden\aGoldenCapture\Files).

Windows 11'de, bir `PrintScreen` kısayolu Windows'un kendi Kırpma Aracı'nı açıyorsa, Ayarlar bu tuşu aGoldenCapture'a devretmeyi önerir (Ayarlar → Erişilebilirlik → Klavye → "Ekran yakalamayı açmak için Print screen tuşunu kullan" seçeneğini kapatır).
**Ayarlar → Kısayollar → Print Screen tuşunu devral** (Windows 11, ilk olarak kapalı) bunu kalıcı olarak yapar: aynı Windows ayarını kapatır (`reg.exe` ile, kendi hesabınızın ayarlarında) ve düz Print screen tuşu sizin seçtiğiniz şeyi yapar (varsayılan olarak bir bölge). Ayarın ne olduğu saklanır ve anahtarı kapattığınızda, Sıfırlama ve Kaldırma işlemlerinde geri yüklenir. Bu ayarı her değiştirdiğinde, Windows'a klavye ayarlarının değiştiği bildirilir (Windows'un kendi Ayarlar sayfasının gönderdiği aynı mesaj, uygulamanın yardımcı programından), böylece Print screen hemen takip eder; eğer Windows'un aracı hâlâ açılıyorsa (veya geri gelmiyorsa), Windows'tan bir kez çıkış yapıp tekrar giriş yapın. aGoldenCapture çalışmadığında, Print screen hiçbir şey yapmaz. Altındaki **Windows ayarını aç**, Windows Ayarları'nın bu sayfasını açar, böylece kendiniz değiştirebilir veya kontrol edebilirsiniz.
**Ayarlar → Kısayollar → Yakalama tuşlarını sıfırla**, bir yakalama tuşu artık hiçbir şey yapmadığında içindir: takılı kalan bir yakalamayı durdurur (devam eden bir kaydı asla durdurmaz) ve uygulamayı kapatmadan tuşları tekrar alır. Uygulama bunu ayrıca kendisi de yapar: bir yakalama tuşuna basıldığında ve bir yakalama 20 saniyedir takılıysa (ekranda seçici yok, kayıt yok), takılı olan bırakılır ve yeni yakalama başlar; alamadığı bir tuş için her 15 saniyede bir tekrar istenir. Açık bir seçici veya bir kayıt asla bununla kesintiye uğratılmaz. İkisiyle de hiçbir şey kaydedilmez veya gönderilmez.
Linux'ta, bazı masaüstleri (çoğu Wayland olanlar) uygulamaların kısayol tuşlarına sahip olmasına veya ekranı yakalamasına izin vermez: uygulamadaki düğmeleri veya tepsinin simgesini kullanın.

## Diller

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. English dışındaki tüm diller yerel bir yapay zeka modeliyle çevrildikten sonra
kontrol edildi: birkaç satır İngilizce kalabilir veya biraz sert okunabilir. Düzeltmeler memnuniyetle karşılanır (bir issue açın).

Uygulama, cihazınızın diline sahipse o dilde, yoksa İngilizce olarak açılır. **Ayarlar → Dil** seçeneği bunu her zaman değiştirir: katlanabilir bir menü, bir arama kutusu ve her dilin kendi adıyla yazıldığı bir liste. Tüm metinler uygulamanın kendisinde bulunur (`web/lang/`): çevrimiçi olarak hiçbir şey çevrilmez ve hiçbir şey indirilmez.

## Özel teşekkürler

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): insan beyni, test ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, test ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, test ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, test ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Yakala"></a><br><b>Yakala</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Ayarlar (her şey kapalı, kısayol tuşları yok, uydurma yollar)"></a><br><b>Ayarlar (her şey kapalı, kısayol tuşları yok, uydurma yollar)</b></td></tr>
</table>

<sub>Ekran görüntüleri, bu kodla oluşturulan uygulamanın kendi arayüzünden, önizleme modunda alınmıştır. Gösterilen yollar ve dosyalar uydurmadır (`C:\Users\You\…`).</sub>

## İlk başlatma

İlk kez açtığınızda (ve bir güncellemeden sonra bir kez), kısa bir **Başlangıç kurulumu** her ayarı tek tek, ekran ekran üzerinden ilerler. Değiştirmedikçe hiçbir şey değişmez; **Başlangıç kurulumunu atla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç kurulumu → **Başlangıç kurulumunu tekrar çalıştır** bunu tekrar gösterir. **Çıkıştan önce sor** (Ayarlar, kapalı) X ve Çıkış'a önce sormasını sağlar.

## Araçlar

Ekran görüntüleri için başka bir şeye gerek yok. **GIF kaydet** ve **video / GIF düzenleyici**, **Ayarlar → Araçlar** bölümünde, bunların bulunup bulunmadığına ve ne işe yaradığına dair listelenen iki ücretsiz aracı kullanır:

- **ffmpeg** (bu ikisi için gerekli). Windows'ta **Hemen al**, BtbN'nin ffmpeg derlemesini indirir
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)). Linux'ta `sudo apt install ffmpeg` komutuyla yükleyin.
- **gifski** (isteğe bağlı, en iyi görünümlü GIF'ler; yoksa ffmpeg onları oluşturur). **Hemen al** (Windows ve Linux)
  bunu [gifski's GitHub releases](https://github.com/ImageOptim/gifski) adresinden indirir.

**Hemen al** yalnızca basıldığında ve hangi dosya, ne kadar büyük ve nereden olduğu belirtildikten sonra çalışır. Dosya, önce GitHub'ın sağladığı SHA-256 değeriyle kontrol edilir, ardından ortak aGolden araçlar klasörüne yerleştirilir (sisteme hiçbir şey kurulmaz).
İndirmeler, ortak aGolden araçlar klasörünün içindeki .downloads klasörüne yapılır ve her indirmeden sonra boşaltılır. Her aracın ayrıca bir **Web sitesi** düğmesi vardır.

**Hemen al** ile edinilen araçlar tek bir klasörde tutulur: `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Diğer aGolden uygulamaları aynı klasörü kullandığı için, birinde edindiğiniz araç diğerleri tarafından da bulunur: bir kez edinmeniz yeterlidir. Önce bu klasöre bakılır, ardından seçtiğiniz dosyaya, standart kurulum klasörlerine ve PATH'e.

Zaten başka bir yerde bir aracınız var mı? Uygulama, onu standart kurulum klasörlerinde (en yeni sürüm öncelikli), winget, Chocolatey ve Scoop klasörlerinde ve PATH'te de bulur. Veya kopyanıza işaret etmek için **Bir dosya seçin…** düğmesine basın (yalnızca bu cihazda hatırlanır; **Forget my choice** bunu geri alır). Başka uygulamaların kendi klasörlerine asla bakmaz. Bir araç eksikse, Record GIF ve düzenleyici hata vermek yerine hangisinin eksik olduğunu belirtir.

## Yönetici olarak çalıştırmayın

aGoldenCapture yönetici yetkilerine ihtiyaç duymaz ve [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) artık yönetici olarak açmayı önermez. Kendiniz bu şekilde açarsanız (sağ tık → Yönetici olarak çalıştır), **video veya GIF kaydı çalışmaz**: Windows, yönetici olarak çalışan bir programın kaydedicisine ekranı devretmeyi reddeder (uygulamanın dayandığı motorun bir sınırlaması; ekran görüntüleri etkilenmez). Bu durum olduğunda uygulama bunu belirtir: uygulamayı kapatın, normal şekilde açın ve tekrar kayıt yapın. Yakalamalar programa göre sıralandığında, kendisi yönetici olarak çalışan bir program dosya adıyla adlandırılır.

## Kurulum

[Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases) sayfasından en yeni dosyayı indirin:

- **Windows:** `aGoldenCapture.exe` (kurulacak bir şey yok).
- **Linux:** `aGoldenCapture.AppImage`: program olarak çalıştırılmasına izin verin (`chmod +x`), ardından başlatın.

Uygulama, siz istediğinizde (Ayarlar → Güncellemeleri kontrol et) veya bu özelliği açtıysanız her açılışta güncellemeleri kontrol eder. Bulduğu yeni sürüm, **Güncellemeleri kontrol et'e bastığımda hemen kur** seçeneğini (Ayarlar → Güncellemeler, ilk olarak kapalı) açmadığınız sürece, yalnızca Güncelle düğmesine bastığınızda kurulur.

.exe ve AppImage dosyalarını hangi klasöre koyarsanız oradan çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulamanın sakladığı veriler kendi klasöründedir (bkz. [Nerede saklar](#where-it-keeps-things)), asla yanındaki klasörde değil.

## İnternet üzerinden ne gönderir

Kendi başına: hiçbir şey. Açıldığında internetten hiçbir şey yüklenmez (yazım denetimi kapalıdır). Ekran görüntüleriniz ve
kayıtlarınız asla bilgisayarınızdan çıkmaz. **Ekrandan metin** Windows'un kendi metin tanıma özelliğini kullanır ve **QR kodu oku**
uygulamanın içindeki bir QR okuyucu kullanır: her ikisi de yalnızca bilgisayarınızda çalışır ve asla çevrimiçi olmaz (bir bağlantı içeren bir QR kodu, yalnızca bildirimine tıklarsanız açılır).

- **✨ AI** (yalnızca birini seçerseniz, anahtarını eklerseniz ve editörde kullanırsanız): editördeki resim (küçültülmüş hali) ve istediğiniz şey, seçtiğiniz yapay zekaya gider: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), yazdığınız adres (Diğer hizmet) veya bu bilgisayardan hiçbir yere (Bu bilgisayarda, `127.0.0.1:11434`). **Test** ve **Yenile** o hizmetin model listesini ister.
- **WebDAV / Nextcloud'a yedekleme (yalnızca o yeri eklerseniz):** ayarlar kopyası, girdiğiniz adrese, verdiğiniz kullanıcı adı ve uygulama şifresiyle gönderilir.
- **Tam sayfa:** internet değil: anahtarı açıkken, uygulama kendi tarayıcınızdaki eklenti için yalnızca bu bilgisayarda `127.0.0.1` adresinde dinler.
- **Hemen al** (yalnızca bastığınızda ve onayladığınızda): o aracın GitHub sürüm sayfasına (api.github.com) en yeni
  sürümü sorar, ardından o tek dosyayı indirir.
- **Güncellemeleri kontrol et:** bu depoyun Sürümler sayfasına en yeni sürümü sorar.
- **Web sitesi:** aracın web sitesini yalnızca tıkladığınızda tarayıcınızda açar.
- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer halka açık aGolden uygulamalarından birini,
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısıyla gösterir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (ilk başta kapalı) onları gezen bir çubuk ekler. İkisi de
  düz bağlantılardır: birine tıklayana kadar hiçbir şey yüklenmez veya gönderilmez.

## Nerede saklar

- **Windows:** uygulamanın sakladığı her şey, kendi Windows hesabınızın tek bir klasöründe bulunur: `C:\Users\<you>\aGolden\aGoldenCapture`:
  `Settings` (ayarları, geçmiş listesi, bitmemiş düzenlemelerin taslakları, eklerseniz yapay zeka anahtarlarınız, `logs` içindeki hata listesi, bu bilgisayarda tutulan yedek kopyalar), `extension` (yalnızca Full sayfa anahtarı açıksa), `Files` (Ayarlar → Dosyalar içinde başka bir klasör seçmedikçe yakalamalarınız) ve uygulama bir yardımcı programa ihtiyaç duyarsa `bin` (her başlatmadan önce SHA-256 ile kontrol edilir; geçici bir klasörden hiçbir şey çalıştırılmaz). Bunu yalnızca kendi hesabınız açabilir, bu yüzden paylaşılan bir PC'deki her hesabın kendine ait olanı vardır.
- **Linux:** aynı şey, `~/aGolden/aGoldenCapture` içinde.
- **.exe (veya AppImage) herhangi bir klasörde durabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey nerede olduğuna bağlı değildir. Kendiliğinden asla taşınmaz.
- **Daha önceki bir sürümden geliyorsanız:** ayarları bir kez `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`) buraya taşınır;
  eski klasör yalnızca kopya kontrol edildikten sonra kaldırılır. Daha önceki bir sürümün kullandığı ve hâlâ dosyalar içeren bir dosyalar klasörü kullanılmaya devam eder (hiçbir şey kendiliğinden taşınmaz). **Ayarlar → Dosyalar** o zaman o klasörü *(eski varsayılan, hâlâ kullanımda)* olarak gösterir ve bir **aGolden klasörüne taşı** düğmesi vardır: uygulamanın oraya kaydettiği yakalamaların taşınıp taşınmayacağını sorar
  (**Taşı** / **Olduğu yerde bırak**; o klasördeki başka her şey kalır) ve yeni yakalamalar o zaman `Files` içine gider.
- **Anahtarlar (yapay zeka anahtarlarınız) şifreli olarak saklanır:** Windows'ta hesabınız için Windows'un kendi koruması (DPAPI) ile, Linux'ta
  sistem anahtarlığında (anahtarlık yoksa: yalnızca uygulama çalışırken, bu yüzden bir sonraki seferde yeniden girersiniz).
  Daha önceki bir sürümün düz metin olarak tuttuğu bir anahtar, ilk okunduğunda şifrelenir.

**Ayarlar → Dosyalar → Değiştir…** başka bir klasör seçer; **Varsayılanı kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilenlerin taşınıp taşınmayacağını sorar: yalnızca oraya kaydettiği yakalamalar (Geçmiş'tekiler) taşınır; o klasördeki başka her şey kalır ve kendi dosyası yoksa hiçbir şey sorulmaz. Ayarlar → **Bu uygulamanın klasörü** → **Aç** uygulamanın kendisinin nerede olduğunu gösterir.

## Bilgisayarınıza ne yazar

Uygulama çalışırken, kendi `Settings` klasöründe iki küçük not dosyasını saniyede yaklaşık iki kez arar: [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)'un uygulamayı güncellemesinden, kaldırmasından veya kapatmasından önce bıraktığı `quit.txt` (veya **Force close** seçeneğini seçtiğinizde bu uygulamanın ikinci bir kopyasının bıraktığı; açık kopya o zaman normal yoldan kapanır) ve aGoldenHub'ın uygulama zaten açıkken orada uygulamanın üzerine tıkladığında bıraktığı `raise.txt` (öne gelir). Uygulama notu siler ve içinden hiçbir şey okumaz; başlarken kalan bir notu da siler. Hiçbir şey çevrimiçi gitmez.

Yakalamalarınız C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux: ~/aGolden/aGoldenCapture/Files; veya seçtiğiniz klasör; ekran görüntüleri yalnızca **Keep it in the captures
folder** açıyken); kendi `Settings` klasöründe: ayarları, geçmiş listesi, bitmemiş düzenlemelerin taslakları, yapay zeka anahtarlarınız (yalnızca eklerseniz), hata listesi (`logs\errors.txt`) ve Bir dosya seçin… ile seçtiğiniz araçların bulunduğu yer; bir GIF veya düzenleme yapılırken, bitince silinen kendi geçici klasörü; paylaşılan aGolden araçlar klasörünün içindeki .downloads klasöründe araç indirmeleri (her birinden sonra boşaltılır).

**Windows'a yapılan değişiklikler (Windows 11, yalnızca Ayarlar → Kısayollar → Print Screen tuşunu devral açıkken):** kendi hesabınızın ayarlarında bir değer, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, Windows'un kendi `reg.exe`'si ile 0 olarak ayarlanır. Öncesi neydiyse saklanır ve anahtarı kapattığınızda, Sıfırla ve Kaldır ile geri konur. Anahtar açıkken uygulamayı elle silerseniz, önce kapatın veya o değeri kendiniz geri ayarlayın (Windows Ayarları → Erişilebilirlik → Klavye → *Use the Print screen key to open screen capture*).

**Başlattığı programlar (yeni):** `reg.exe` (yalnızca o anahtar için: o tek değeri okur, ayarlar veya kaldırır). Kendi yardımcısı da Windows'a o ayarın değiştiğini bildirir, böylece Print screen hemen uyar.

## Açılır pencereler ve komut pencereleri

Her soru ve mesaj, uygulamanın kendi açılır penceresidir ve kendine özgü bir görünüme sahiptir. Bir komut penceresi yalnızca iki durumda görünür ve uygulama içi bir açılır pencere, ne yaptığını belirterek bunu önceden bildirir: bir güncelleme yüklenirken (**Güncelle v…'ye**, **Zorla güncelle** veya **Güncellemeleri denetlediğimde hemen yükle**: Windows'un kendi komut istemcisi uygulamanın kapanmasını bekler, yeni sürümü eski .exe'nin yerine koyar, uygulamayı yeniden açar ve kendini kapatır) ve Tehlike bölgesindeki **Uygulamayı sıfırla** / **Kaldır** için (işlem, uygulama kapandıktan sonra tamamlanır).

**Zorla kapat** (zaten açık bir kopya varken ikinci bir kopya açtığınızda önerilir): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmayı reddediyorsa, bir açılır pencere bunu bildirir ve önce sorar. Yalnızca **Evet** seçildikten sonra uygulama, Windows PowerShell'i bir kez, pencere olmadan başlatır, Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.

**Çıkış yapılsın mı?** sorusu (**Çıkıştan önce sor** açıyken gösterilir) bir **Bir daha sorma** kutusu içerir: bu kutuyu işaretleyip **Çıkış**'a bastığınızda **Çıkıştan önce sor** kapatılır ve Ayarlar bunu yeniden açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendiniz kontrol edin

- **Kod:** Uygulamanın çalıştırdığı her şey bu repoda (`desktop/` ve `web/`).
- **GitHub tarafından derlendi:** Her sürüm, bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)) GitHub Actions tarafından, GitHub'ın kendi makinelerinde (Windows ve Linux) oluşturulur; hiçbir şey elle yüklenmez. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı beyanlar:** GitHub, hangi derlemenin her dosyayı oluşturduğunun kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 and VirusTotal:** her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasına (yaklaşık 70 antivirüs motoru) bağlantı verir.
- **Günlük sunucusu yok:** uygulamanın, günlükleri veya raporları göndereceği bir adresi yoktur.

## Kaldırma

> ⚠️ **Uygulamayı sıfırla** ve **Kaldır** işlemleri geri alınamaz: yakalama geçmişinizi, tamamlanmamış düzenlemelerin taslaklarını ve ayarlarını, Claude API anahtarınızla birlikte silerler. **Kaydettiğiniz dosyalar**, aşağıdaki kutuyu işaretlememeniz halinde korunur.

**Uygulamadan:** Ayarlar → **Tehlike bölgesi** (koyu kırmızı, açana kadar katlı). Bir düğmeye 3 kez basın, ardından uygulama bir kez daha sorar ve tam olarak neyin gideceğini neyin kalacağını gösterir; Evet demeniz dışında hiçbir şey olmaz.

- **Uygulamayı sıfırla**, `Settings` klasörünü boşaltır ve onu yeniden açar.
- **Kaldır**, `Settings` ve `bin` klasörlerini, kısayollarını ve Windows ile başlama özelliğini (Linux: oturum açarken) kaldırır, ardından .exe dosyasının nerede olduğunu söyler (yalnızca uygulama klasörünün içindeyse o da silinir; aksi halde kendiniz silin). **Kaydettiğiniz yakalamalar**, **Kaydettiğim dosyaları da sil (N dosya, X MB)** kutusunu işaretlememeniz halinde korunur (başlangıçta işaretli değildir). Kendi seçtiğiniz bir klasör her zaman korunur. Uygulama klasörü yalnızca içinde hiçbir şey kalmadıysa gider.
- İkisi de, uygulama değiştirdiyse, Windows'un *Ekran yakalamayı açmak için Print Screen tuşunu kullan* ayarını önce geri yükler.

**Manuel olarak:**

**Windows:** Kapatın (görev çubuğundan da) ve `aGoldenCapture.exe` dosyasını nereye koyduysanız oradan silin, ardından `C:\Users\<you>\aGolden\aGoldenCapture` klasörünü silin
(`Files` klasörü kaydettiğiniz şeyleri içerir: isterseniz onu koruyun). *Windows ile başlat* özelliğini açtıysanız, önce kapatın. *Print Screen tuşunu devral* özelliğini açtıysanız, onu da önce kapatın. *Hemen al* ile edindiğiniz araçlar `%LOCALAPPDATA%\aGolden tools` konumundadır (diğer aGolden uygulamaları da onları kullanır: yalnızca hiçbiri ihtiyaç duymuyorsa silin).

**Linux:** Kapatın (görev çubuğundan da) ve `aGoldenCapture.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenCapture` klasörünü silin. *Oturum açtığımda başlat* özelliğini açtıysanız, önce kapatın
(veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtarlığınızda tutulan bir anahtar, masaüstünüzün anahtarlık uygulamasıyla kaldırmadan orada kalır. Araçlar `~/.local/share/aGolden tools` konumundadır.

## Lisanslar

ffmpeg ve gifski uygulamanın bir parçası değildir: bunları kendi geliştiricilerinden, kendi lisansları altında kendiniz temin edersiniz
(ffmpeg: BtbN derlemelerinde GPL; gifski: AGPL-3.0). Bir aracın indirmesiyle birlikte bir lisans dosyası varsa, bu dosya uygulamada aracın yanına yerleştirilir.

## Ne değişti

[CHANGELOG.md](CHANGELOG.md)'ye bakın. Uygulamada: **Ayarlar → Fikir öner veya hata bildir** (bu sayfayı açar; uygulamanın kendisi hiçbir şey göndermez).

## Lisans

MIT, bkz. [LICENSE](LICENSE) (ffmpeg ve gifski'nin kendi lisansları vardır, yukarıda). Bir hobi projesidir, olduğu gibi sunulur, garanti verilmemektedir.
