<!-- source-sha256: 4652ab602d19bf42b8f23ee36101dcc3a56f16f9e0b5f3689e1a5c722e642231 -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

# aGoldenCapture

ShareX tarzında ekran görüntüleri, ekran kayıtları ve bir düzenleyici. Windows ve Linux için. Her şey bilgisayarınızda kalır: hiçbir şey yüklenmez.

- **Yakala:** Bir bölge (bir alanı sürükleyin; Windows'ta bir pencereye tıklayın ve seçim ona göre ayarlanır), belirlenmiş bir bölge (her seferinde aynı alan), aktif pencere (Windows), tam ekran veya panodan. Bir büyütücü tam pikseli gösterir.
- **Kaydet** ekranı veya bir alanı MP4 video olarak (bilgisayarın sesini açarsanız onunla birlikte), duraklatın ve devam ettirin veya **GIF Kaydet**: kayıt bilgisayarınızda bir GIF'e dönüştürülür.
- **aGoldenCapture'ı yakalamaların dışına çıkarın** (Ayarlar → Kayıt, başlangıçta kapalı): OBS gibi, pencere açık kalır ancak ekran görüntüleri veya kayıtlarda, diğer uygulamaların yakalamalarında veya ekran paylaşımlarında asla görünmez. Bu sürüm, ilk açıldığında, daha önce açıksa bile bir kez kapatır.
- **Araçlar:** bir renk seçin (kodunu kopyalar), bir QR kodunu okuyun, ekrandan metin (yalnızca Windows'un kendi metin tanıma özelliği, Windows'a özel).
- **Düzenleyici:** kırp, oklar, çizgiler, kutular, daireler, kalem, vurgulayıcı, metin, numaralandırılmış adımlar, bulanıklaştırma ve pikselleştirme, katmanlarla, geri al ve tekrar et. Ardından Kaydet, Farklı Kaydet, Kopyala veya Sabitle (her şeyin üzerinde tutar).
- **Video / GIF düzenleyici:** bir kaydı parçalara ayırın, kaldırın veya yeniden sıralayın, kırpın, boyutlandırın, hızı ayarlayın, ters çevirin, sesli veya sessiz, ardından bir MP4 veya GIF kopyası kaydedin (orijinal asla değiştirilmez).
- **Geçmiş**, bu bilgisayarda yakalanan her şeyi listeler, daha sonra düzenlemek için taslaklarla birlikte.
- **✨ Claude** (isteğe bağlı, kapalı: Ayarlar → Claude, kendi Claude API anahtarınızla): düzenleyicide, bir resimdeki metni kopyalayın, çevirin, açıklayın, adlandırın veya **Kişisel bilgileri gizle** (bulduğu adları, e-postaları, sayıları ve yüzleri bulanıklaştırır). Bunun için Anthropic'e istek başına ödeme yaparsınız.
- **AI, siz istediğinizde görüş alanınızdan uzak kalır.** Ayarlar → **AI özelliklerini göster** başlangıçta kapalıdır: açana kadar, AI ile ilgili hiçbir şey uygulamanın herhangi bir yerinde görünmez, her AI ayarı kapalıdır ve hiçbir şey asla bir AI'ye gönderilmez.
- **Başlangıçta hiçbir şey açık değildir.** Ayarlar'daki her anahtar kapalıdır ve hiçbir kısayol ayarlanmamıştır: kendi kısayolunuzu Ayarlar → Kısayollar'da (örneğin, bir bölge için `Ctrl+PrintScreen`) seçin.
- **Ekran görüntüsünün nereye gittiği:** her "Ekran görüntüsünden sonra" anahtarı kapalıyken, uygulamanın penceresi açılır ve yeni ekran görüntüsü **En Son** ve **Geçmiş** bölümünde "kaydedilmedi" olarak işaretlenir ve bir **Kaydet** düğmesi bulunur. Kaydetmediğiniz, uygulama kapandığında silinir; her birini saklamak için **Yakalamalar klasöründe sakla**'yı açın (yakalamalar klasörü: C:\Users\<you>\aGolden\aGoldenCapture\Files).

On Windows 11, eğer `PrintScreen` kısayolu Windows'un kendi Ekran Görüntüsü Aracı'nı açıyorsa, Ayarlar size bu kısayolu
aGoldenCapture'a devretme imkanı sunar (Ayarlar → Erişilebilirlik → Klavye → "Ekran Görüntüsü tuşunu ekran yakalama için kullan" seçeneğini kapatır).
**Ayarlar → Kısayollar → Print Screen tuşunu Devral** (Windows 11, başlangıçta kapalı) bunu kesin olarak yapar: aynı
Windows ayarını kapatır ( `reg.exe` ile, kendi hesabınızın ayarlarında) ve düz Print Screen tuşu sizin seçtiğinizi yapar
(varsayılan olarak bir bölge). Ayarın önceki durumu korunur ve anahtarı kapattığınızda, Sıfırla ve
Kaldırıldığında geri yüklenir. Her ayar değişikliğinde Windows'a klavye ayarlarının değiştiği bildirilir (aynı mesaj Windows'un
kendi Ayarlar sayfasından, uygulamanın yardımcı programı tarafından gönderilir), böylece Print Screen hemen takip eder; Windows'un aracı hala
açılıyorsa (veya geri gelmiyorsa), bir kez Windows'tan çıkış yapıp tekrar giriş yapın. aGoldenCapture çalışmıyorken, Print Screen
hiçbir şey yapmaz. **Windows ayarını aç** altında, bu ayarı kendiniz değiştirmek veya kontrol etmek için Windows'un Ayarlar sayfasını açar.
**Ayarlar → Kısayollar → Yakalama tuşlarını Sıfırla** bir yakalama tuşu artık hiçbir şey yapmadığında kullanılır: takılıp kalmış bir yakalamayı durdurur (asla devam eden bir kayıt değil) ve tuşları yeniden alır, uygulamayı kapatmadan. Uygulama bunu kendisi de yapar: bir yakalama tuşuna basıldığında ve bir yakalama 20 saniyedir takılı kalmışsa (ekranda seçici yok, kayıt yok), takılı kalan yakalama bırakılır ve yeni yakalama başlar; alınamayan bir tuş
her 15 saniyede bir tekrar istenir. Açık bir seçici veya kayıt asla bundan etkilenmez. Hiçbir şey kaydedilmez veya gönderilmez.
Linux'ta, bazı masaüstleri (çoğu Wayland olanlar) uygulamaların kısayollara sahip olmasına veya ekranı sormadan yakalamasına izin vermez: uygulamadaki düğmeleri veya sistem tepsisi simgesini kullanın.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. English dışındaki tüm diller yerel bir yapay zeka modeliyle çevrildi ve ardından
kontrol edildi: birkaç satır İngilizce kalabilir veya biraz garip okunabilir. Düzeltmeler bekliyoruz (bir sorun açın).

Uygulama, cihazınızda varsa cihazınızın dilinde açılır, aksi takdirde İngilizce olarak açılır. **Ayarlar → Dil** istediğiniz zaman değiştirir: bir arama kutusu içeren, katlanabilir bir menü, her dil kendi adıyla yazılmış. Tüm metin uygulamanın kendisindedir (`web/lang/`): hiçbir şey çevrimiçi çevrilmez ve hiçbir şey indirilmez.

## Özel Teşekkürler

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): insan beyni, testler ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, testler ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, testler ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, testler ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Capture"></a><br><b>Yakala</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Ayarlar (her şey kapalı, kısayol tuşu yok, uydurma yollar)"></a><br><b>Ayarlar (her şey kapalı, kısayol tuşu yok, uydurma yollar)</b></td></tr>
</table>

<sub>Ekran görüntüleri, bu koddan oluşturulan uygulamanın kendi arayüzüdür ve önizleme modunda çekilmiştir. Gösterilen yollar ve dosyalar uydurmadır (`C:\Users\You\…`).</sub>

## İlk Başlatma

Uygulamayı ilk açışınızda (ve bir güncellemeden sonra bir kez), kısa bir **Başlangıç Ayarı** tüm ayarları tek tek ekranlarda gözden geçirir. Siz değiştirmediğiniz sürece hiçbir şey değişmez; **Başlangıç Ayarını Atla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç Ayarı → **Başlangıç Ayarını Tekrar Çalıştır** tekrar gösterir. **Çıkışta Onayla** (Ayarlar, kapalı) X ve Çıkış'ın önce sormasını sağlar.

## Araçlar

Ekran görüntüleri başka bir şeye ihtiyaç duymaz. **GIF Kaydet** ve **video / GIF düzenleyici** iki ücretsiz araç kullanır, bunlar **Ayarlar → Araçlar** bölümünde listelenir; bulunup bulunmadıkları ve ne için kullanıldıkları belirtilir:

- **ffmpeg** (bu ikisi için gereklidir). Windows'ta, **İndir** BtbN'nin ffmpeg derlemesini indirir ([BtbN'nin FFmpeg Derlemeleri](https://github.com/BtbN/FFmpeg-Builds)). Linux'ta, `sudo apt install ffmpeg` ile kurun.
- **gifski** (isteğe bağlı, en iyi görünen GIF'ler; yoksa ffmpeg onları oluşturur). **İndir** (Windows ve Linux) [gifski'nin GitHub yayınlarından](https://github.com/ImageOptim/gifski) indirir.

İndir yalnızca tıkladığınızda ve dosyanın ne kadar büyük olduğunu ve nereden olduğunu belirttikten sonra çalışır. Dosya önce GitHub'ın sağladığı SHA-256 ile kontrol edilir, ardından paylaşılan aGolden araçlar klasörüne konur (sistemde hiçbir şey kurulmaz). İndirmeler, paylaşılan aGolden araçlar klasörünün içindeki bir .downloads klasörüne gider ve her bir indirmeden sonra boşaltılır. Her aracın ayrıca bir **Web Sitesi** düğmesi vardır.

**İndir** ile edindiğiniz araçlar, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`) klasöründe saklanır. Diğer aGolden uygulamaları aynı klasörü kullanır, bu nedenle bir uygulamada edindiğiniz bir araç diğerleri tarafından da bulunabilir: bir kez indirin. Önce burada, ardından seçtiğiniz dosya, normal kurulum klasörleri ve PATH'te aranır.

Zaten başka bir yerde bir araca sahip misiniz? Uygulama ayrıca onu normal kurulum klasörlerinde, winget, Chocolatey ve Scoop klasörlerinde ve PATH'inizde de bulur. Veya kopyanızı belirtmek için **Bir dosya seçin…** düğmesine basın (yalnızca bu cihazda hatırlanır; **Seçimimi unut** geri alır). Başka uygulamaların kendi klasörlerine bakmaz. Bir araç eksikse, GIF Kaydet ve düzenleyici başarısız olmak yerine hangisinin eksik olduğunu söyler.

## Yönetici olarak çalıştırmayın

aGoldenCapture yönetici haklarına ihtiyaç duymaz ve [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) artık yönetici olarak açma seçeneği sunmuyor. Eğer kendiniz yönetici olarak açarsanız (sağ tıklayın → Yönetici olarak çalıştır), **video veya GIF kaydetme işlemi çalışmaz**: Windows, yönetici olarak çalışan bir programın kaydedicisine ekranı vermeyi reddeder (uygulamanın oluşturulduğu motorun bir sınırlamasıdır; ekran görüntüleri bundan etkilenmez). Uygulama bu durumda size bildirir: kapatın, normal şekilde açın ve tekrar kaydedin.
Yakalamalar program tarafından sıralandığında, kendisi yönetici olarak çalışan bir program, dosya adıyla gösterilir.

## Install

[Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases) adresinden en yeni dosyayı indirin:

- **Windows:** `aGoldenCapture.exe` (kurulum gerektirmez).
- **Linux:** `aGoldenCapture.AppImage`: bir program olarak çalışmasına izin verin (`chmod +x`), ardından başlatın.

Uygulama, yalnızca siz istediğinizde (Ayarlar → Güncellemeleri Kontrol Et) veya siz etkinleştirdiyseniz her açılışında güncelleme kontrolü yapar. Bulduğu yeni bir sürüm, yalnızca Güncelle'ye bastığınızda kurulur, aksi takdirde **Güncellemeleri Kontrol Et'e bastığımda hemen kur** (Ayarlar → Güncellemeler, başlangıçta kapalı) seçeneğini etkinleştirmeniz gerekir.

.exe ve AppImage, koyduğunuz herhangi bir klasörden çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulama, kendi klasöründe saklar (bkz. [Nereye Kaydeder](#where-it-keeps-things)), asla yanında değil.

## İnternete Ne Gönderir

Kendi başına: hiçbir şey. Açıldığında internetten hiçbir şey yüklenmez (yazım denetleyicisi kapalıdır). Ekran görüntüleri ve
kayıtlarınız asla bilgisayarınızdan çıkmaz. **Ekrandaki metin**, Windows'un kendi metin tanıma özelliğini kullanır ve **QR kodunu oku**
uygulama içindeki bir QR kod okuyucu kullanır: her ikisi de yalnızca bilgisayarınızda çalışır ve asla çevrimiçi olmaz (bir bağlantı içeren QR kodu yalnızca
bildirimine tıkladığınızda açılır).

- **✨ Claude** (yalnızca etkinleştirdiğinizde, anahtarınızı eklediğinizde ve düzenleyicide kullandığınızda): düzenleyicideki resim (küçültülmüş olarak) ve sorduğunuz şey, anahtarınızla birlikte Anthropic'in API'sine gönderilir.
- **Bunu Al** (yalnızca tıkladığınızda ve evet dediğinizde): bu aracın GitHub sürüm sayfasından (api.github.com) en son sürümü ister, ardından o tek dosyayı indirir.
- **Güncellemeleri Kontrol Et:** bu depodaki Sürümler sayfasından en son sürümü ister.
- **Web Sitesi:** tıkladığınızda aracın web sitesini tarayıcınızda açar.
- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer herkese açık aGolden uygulamalarından birini ve [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısını gösterir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (başlangıçta kapalıdır) bunları geçiren bir çubuk ekler. Her ikisi de
düz bağlantıdır: herhangi bir şeye tıklayana kadar hiçbir şey yüklenmez veya gönderilmez.

## Neleri Saklar

- **Windows:** Uygulamanın sakladığı her şey, kendi Windows hesabınızdaki tek bir klasörde bulunur: `C:\Users\<you>\aGolden\aGoldenCapture`:
  `Ayarlar` (ayarları, geçmiş listesi, bitmemiş düzenlemelerin taslakları, bir tane eklerseniz Claude API anahtarınız), `Dosyalar` (yakalamalarınız, Ayarlar → Dosyalar bölümünde başka bir klasör seçmediğiniz sürece) ve uygulama yardımcı bir program gerektirirse `bin` (her başlatmada SHA-256 ile kontrol edilir; hiçbir şey geçici bir klasörden çalıştırılmaz). Sadece hesabınız onu açabilir, bu nedenle paylaşımlı bir bilgisayardaki her hesabın kendi klasörü vardır.
- **Linux:** Aynı şekilde, `~/aGolden/aGoldenCapture` içinde.
- **.exe (veya AppImage) herhangi bir klasörde bulunabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey bulunduğu yere bağlı değildir. Kendiliğinden hareket etmez.
- **Daha eski bir sürümden geçiş yapıyorsanız:** ayarları bir kez `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`) konumundan buraya taşınır; eski klasör sadece kopyalama kontrol edildikten sonra kaldırılır. Daha eski bir sürümün hala dosya içerdiği bir dosya klasörü kullanılıyorsa, kullanılmaya devam eder (hiçbir şey kendiliğinden hareket etmez). **Ayarlar → Dosyalar** daha sonra bu klasörü *(eski varsayılan, hala kullanılıyor)* olarak gösterir ve bir **aGolden klasörüne taşı** düğmesi bulunur: uygulamayı orada kaydettiğiniz yakalamaları taşıyıp taşımamak istediğinizi sorar (**Taşı** / **Olduğu yerde bırak**; o klasördeki diğer her şey olduğu yerde kalır) ve yeni yakalamalar `Dosyalar` bölümüne gider.
- **Anahtarlar (Claude API anahtarınız) şifreli saklanır:** Windows'ta hesabınız için Windows'un kendi korumasıyla (DPAPI), Linux'ta sistem anahtar halkasında (anahtar halkası yoksa: sadece uygulama çalışırken, bu nedenle bir sonraki sefer tekrar girersiniz). Daha eski bir sürümde düz metin olarak saklanan, ilk okunduğunda şifrelenir.

**Ayarlar → Dosyalar → Değiştir…** başka bir klasör seçer; **Varsayılanı kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilmiş olanları taşımak isteyip istemediğinizi sorar: sadece orada kaydettiği yakalamalar (Geçmiş'te bulunanlar) taşınır; o klasördeki diğer her şey olduğu yerde kalır ve kendi dosyası yoksa, hiçbir şey sorulmaz. Ayarlar → **Bu uygulamanın klasörü** → **Aç** uygulamanın kendisinin nerede olduğunu gösterir.

## Bilgisayarınızda Ne Yazar

Uygulama çalışırken, kendi `Settings` klasöründe saniyede yaklaşık iki kez iki küçük not dosyası arar: [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) tarafından güncelleme, kaldırma veya uygulamayı kapatmadan önce veya uygulamanın ikinci bir kopyası tarafından **Zorla Kapat** seçeneğini seçtiğinizde (açık olan kopya daha sonra normal şekilde kapanır) bıraktığı `quit.txt` ve aGoldenHub tarafından uygulamanı orada zaten açıkken tıkladığınızda (öne çıkar) bıraktığı `raise.txt`. Uygulama notu siler ve ondan hiçbir şey okumaz; ayrıca başlatıldığında kalan bir notu da siler. Hiçbir şey çevrimiçi gitmez.

C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux: ~/aGolden/aGoldenCapture/Files; veya seçtiğiniz klasör; yalnızca **Yakalamalar klasöründe sakla** açık olduğunda ekran görüntüleri); `Settings` klasöründe: ayarlarınız, geçmiş listesi, bitmemiş düzenlemelerin taslakları,
Claude API anahtarınız (yalnızca bir tane eklerseniz) ve Dosya Seç… ile seçtiğiniz araçların nerede olduğu; bir GIF veya düzenleme yapılırken,
bittiğinde silinen kendi geçici klasörü; paylaşılan aGolden araçları klasörünün içindeki bir .downloads klasöründe araç indirmeleri (her birinden sonra boşaltılır).

**Windows'ta Yapılan Değişiklikler (Windows 11, yalnızca Ayarlar → Kısayollar → Print Screen tuşunu Devral seçeneği açıkken):** kendi hesabınızın ayarlarında bir değer, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, Windows'un kendi `reg.exe` ile 0 olarak ayarlanır. Önceki değeri saklanır ve anahtarı kapatırken, Sıfırla ve Kaldırırken geri yüklenir. Uygulamayı elinizle kapatmadan önce anahtarı kapatın veya o değeri kendiniz geri ayarlayın (Windows Ayarları → Erişilebilirlik → Klavye → *Ekran görüntüsü almak için Print Screen tuşunu kullan*).

**Başlattığı Programlar (yeni):** `reg.exe` (yalnızca o anahtar için: o tek değeri okur, ayarlar veya kaldırır). Kendi yardımcısı ayrıca Windows'a o ayarın değiştiğini bildirir, böylece Print Screen hemen takip eder.

## Açılır Pencereler ve Komut Penceresi

Her soru ve mesaj, uygulamanın kendi görünümünde kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda görünür ve uygulama içi bir açılır pencere önce bunun ne yapacağını belirtir: bir güncelleme yüklenirken (**v…'ye Güncelle**, **Zorla Güncelle** veya **Güncellemeleri Kontrol Et'e bastığımda hemen yükle**: Windows'un kendi komut istemi, uygulamanın kapanmasını bekler, yeni sürümü eski .exe dosyasının yerine koyar, uygulamayı yeniden açar ve kendisini kapatır) ve Tehlike Bölgesi'ndeki **Uygulamayı Sıfırla** / **Kaldır** seçeneklerinde (işlemi uygulama kapandıktan sonra tamamlar).

**Zorla Kapat** (zaten açık bir tane varken ikinci bir kopya açtığınızda sunulur): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmayı reddederse, bir açılır pencere bunu söyler ve önce sorar. Yalnızca **Evet**'e bastıktan sonra uygulama bir kez Windows PowerShell'i penceresiz başlatır, Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.

**Çıkış Yap…?** sorusu (**Çıkış Yapmadan Önce Sor** açık olduğunda gösterilir) bir **Tekrar Sorma** kutusuna sahiptir: bunu işaretleyip **Çıkış Yap**'a basmak **Çıkış Yapmadan Önce Sor**'u kapatır ve Ayarlar tekrar açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike Bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendi Kontrolünüz

- **Kod:** Uygulamanın çalıştığı her şey bu depoda (`desktop/` ve `web/`) bulunuyor.
- **GitHub Tarafından Oluşturuldu:** Her sürüm, bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)), GitHub'ın kendi makinelerinde (Windows ve Linux) GitHub Actions tarafından oluşturuluyor; hiçbir şey manuel olarak yüklenmiyor. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı Onaylar:** GitHub, her dosyayı oluşturan derlemenin kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 ve VirusTotal:** Her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasını (yaklaşık 70 antivirüs motoru) bağlantılandırır.
- **Günlük sunucusu yok:** Uygulamanın günlük veya rapor göndereceği bir adresi yok.

## Kaldırma

> ⚠️ **Uygulamayı Sıfırla** ve **Kaldır** geri alınamaz: yakalama geçmişinizi, bitmemiş düzenlemelerin taslaklarını ve ayarlarınızı, Claude API anahtarınızla birlikte silerler. **Kaydettiğiniz dosyalar kalır** aşağıda işaret kutusunu işaretlemediğiniz sürece.

**Uygulamadan:** Ayarlar → **Tehlike Bölgesi** (koyu kırmızı, açılana kadar katlanmış). 3 kez bir düğmeye basın, ardından uygulama bir kez daha sorar ve nelerin gideceğini ve nelerin kalacağını tam olarak gösterir; Evet demediğiniz sürece hiçbir şey olmaz.

- **Uygulamayı Sıfırla**, `Settings` klasörünü boşaltır ve tekrar açar.
- **Kaldır**, `Settings` ve `bin` klasörlerini, kısayollarını ve Windows ile birlikte başlatılmasını (Linux: oturum açmada) kaldırır, ardından .exe dosyasının nerede olduğunu söyler (o da yalnızca uygulamanın klasörünün içinde oturuyorsa silinir; aksi takdirde kendiniz silin).
  **Kaydettiğiniz yakalamalar kalır**, **Ayrıca kaydedilmiş dosyalarımı sil (N dosya, X MB)** kutusunu işaretlemediğiniz sürece (başlangıçta işaretli değil). Kendi seçtiğiniz bir klasör her zaman kalır. Uygulamanın klasörü yalnızca içinde hiçbir şey kalmadığında gider.
- Her ikisi de, uygulama değiştirmişse Windows'un *Ekran görüntüsü tuşunu kullanmak için ekran yakalamayı aç* ayarını geri yükler.

**Elle:**

**Windows:** Kapatın (tepsiden de) ve nereye koyduysanız `aGoldenCapture.exe` dosyasını silin, ardından `C:\Users\<you>\aGolden\aGoldenCapture` (kaydettiğiniz dosyalar `Files` klasöründe bulunur: istiyorsanız saklayın). *Windows ile birlikte başlat* özelliğini açtıysanız, önce kapatın. *Ekran görüntüsü tuşunu devral* özelliğini açtıysanız, önce onu da kapatın. *Alın* ile birlikte gelen araçlar `%LOCALAPPDATA%\aGolden tools` adresinde bulunur (diğer aGolden uygulamaları da bunları kullanır: hiçbirinin ihtiyacı yoksa yalnızca o zaman silin).

**Linux:** Kapatın (tepsiden de) ve `aGoldenCapture.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenCapture`. *Oturum açıldığında başlat* özelliğini açtıysanız, önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtar zincirinizde tutulan bir anahtar, masaüstü anahtar zinciri uygulamanızla silene kadar orada kalır. Araçlar `~/.local/share/aGolden tools` adresinde bulunur.

## Lisanslar

ffmpeg ve gifski uygulamanın bir parçası değildir: bunları kendi üreticilerinden, kendi lisansları altında kendiniz alırsınız (ffmpeg: BtbN'nin derlemelerinde GPL; gifski: AGPL-3.0). Bir aracın lisans dosyası, indirimi bir lisans dosyası içeriyorsa, uygulamanın klasöründe yanında saklanır.

## Ne değişti

[CHANGELOG.md](CHANGELOG.md) adresine bakın.

## Lisans

MIT lisansı, [LICENSE](LICENSE) dosyasında belirtilmiştir (ffmpeg ve gifski'nin de yukarıda belirtilen kendi lisansları vardır). Bir hobi projesi olup, herhangi bir garanti olmaksızın "olduğu gibi" sunulmaktadır.
