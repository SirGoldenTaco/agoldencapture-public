<!-- source-sha256: 9c4f0a62793081786f3f9a848f2dee94fd544ee220d5734231cb7138d6b802ca -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenCapture" width="100%"></p>

# aGoldenCapture

Zrzuty ekranu, nagrywanie ekranu i edytor, w stylu ShareX. Dla Windows i Linux. Wszystko pozostaje na Twoim
komputerze: nic nie jest wysyłane do sieci.

- **Przechwyć:** region (przeciągnij obszar; na Windows kliknij okno, a zaznaczenie dopasuje się do niego), ustawiony region (ten sam obszar za każdym razem), aktywne okno (Windows), pełny ekran lub ze schowka. Lupa pokazuje dokładny piksel.
- **Nagrywaj** ekran lub obszar jako wideo MP4 (z dźwiękiem komputera, jeśli go włączysz), wstrzymuj i wznowiaj nagrywanie lub **Nagraj GIF**: nagranie jest tworzone jako GIF na Twoim komputerze.
- **Ukryj aGoldenCapture na zrzutach** (Ustawienia → Nagrywanie, domyślnie wyłączona): podobnie jak w OBS, okno pozostaje otwarte, ale nigdy nie pojawia się na zrzutach ekranu ani w nagraniach, również nie w przechwytywaniach ani udostępnieniach ekranu innych aplikacji. Ta wersja wyłącza tę funkcję jednokrotnie przy pierwszym uruchomieniu, nawet jeśli była włączona.
- **Narzędzia:** wybór koloru (kopiuje jego kod), odczyt kodu QR, tekst z ekranu (własna rozpoznawanie tekstu systemu Windows, tylko Windows).
- **Edytor:** kadrowanie, strzałki, linie, ramki, okręgi, pióro, marker, tekst, numerowane kroki, rozmycie i pikselizacja, z warstwami, cofnij i ponów. Następnie Zapisz, Zapisz jako, Kopiuj lub Przypnij (trzymaj na wierzchu wszystkiego).
- **Edytor wideo / GIF:** dzielenie nagrania na części, usuwanie lub zmiana kolejności, kadrowanie, rozmiar, prędkość, odtwarzanie wstecz, z dźwiękiem lub bez, a następnie zapisz kopię MP4 lub GIF (oryginał nigdy nie jest zmieniany).
- **Historia** zawiera listę wszystkiego, co zostało przechwycone na tym komputerze, wraz ze Szkicami dla edycji, które zapisałeś, aby dokończyć je później. **Szukaj słów na moich zrzutach ekranu** (Windows, domyślnie wyłączone): własne rozpoznawanie tekstu systemu Windows odczytuje każdy obraz raz, na tym komputerze, dzięki czemu wyszukiwanie w Historii znajduje je na podstawie tego, co przedstawiają.
- **Przechwytywanie przewijane (Windows):** wybierz obszar, naciśnij Start, a aplikacja sama przewinie kółko myszy nad nim i połączy widoki w jeden wysoki obraz (nigdy nie wysyła klawiszy ani kliknięć).
- **Pełny ekran:** wszystkie ekrany na jednym obrazie lub monitor, który wybierzesz (lub ten, na którym znajduje się mysz).
- **Nagrania:** Twój mikrofon (mieszany z dźwiękiem komputera) i Twoja kamera w okrągłej bańce, oba domyślnie wyłączone; przesuwanie i zmiana rozmiaru strefy nagrywania.
- **Zrób to ładnie** (tło, marginesy, zaokrąglone rogi, cień, ramka) i **Wskaż** (reflektor, lupa) w edytorze.
- **Pełna strona (przeglądarki Brave i inne oparte na Chromium, domyślnie wyłączone):** rozszerzenie przeglądarki rysuje całą stronę internetową i przekazuje ją do aplikacji. Ustawienia → Rozszerzenie przeglądarki (Pełna strona) → **Pozwól rozszerzeniu przeglądarki przekazywać strony do aplikacji** jest domyślnie wyłączone; po włączeniu aplikacja zapisuje rozszerzenie w `C:\Users\<you>\aGolden\aGoldenCapture\extension` i nasłuchuje tylko na tym komputerze (`127.0.0.1`, porty 47613–47616 lub wolny port), pobierając obraz wyłącznie od rozszerzenia za pomocą klucza wydanego przez aplikację. Sam musisz je załadować (brave://extensions → Tryb deweloperski → Załaduj nierozpakowane).
- **Kopia zapasowa (opcjonalnie, domyślnie wyłączone):** kopie ustawień tej aplikacji w miejscach, które wybierzesz: folder (działają też foldery OneDrive, Google Drive i Dropbox), klucz USB lub WebDAV / Nextcloud (adres, który wpiszesz). Twoje klucze trafiają do kopii tylko wtedy, gdy ją zabezpieczysz hasłem (AES-256-GCM).
- **Ustawienia → Dzienniki:** aplikacja przechowuje krótką listę własnych błędów tylko na tym komputerze (`Settings\logs\errors.txt`, maksymalnie 512 KB); nic nie jest wysyłane. **Eksportuj moje dzienniki** zapisuje kopię z Twoją nazwą użytkownika, nazwą tego komputera, folderem domowym, adresem e-mail i adresami internetowymi oraz kluczami usuniętymi, i pokazuje ją przed zapisaniem.
- **✨ AI (opcjonalnie, domyślnie wyłączone: Ustawienia → AI/Internet zaczyna się od Wyłączone).** W edytorze: kopiuj tekst z obrazu, tłumacz go, wyjaśniaj, nazywaj lub **Ukryj dane osobowe** (rozmywa znalezione nazwy, adresy e-mail, numery i twarze). Wybierasz, kto odpowiada: **Claude** (Twój własny klucz, `api.anthropic.com`), **OpenRouter** (Twój własny klucz, `openrouter.ai`; darmowe modele są uruchamiane przez dostawców, którzy mogą przechowywać to, co wysyłasz, i karta to wskazuje), **Inna usługa** (dowolny adres i klucz zgodne z OpenAI, które wpiszesz) lub **Na tym PC** (Ollama na `127.0.0.1:11434`: nic nie opuszcza Twojego komputera). Każda karta wskazuje, dokąd dane są wysyłane i co jest przesyłane.
- **AI pozostaje niewidoczna, dopóki jej nie chcesz.** Ustawienia → **Pokaż funkcje AI** jest domyślnie wyłączone: dopóki go nie włączysz, nic o AI nie pojawia się nigdzie w aplikacji, wszystkie ustawienia AI są wyłączone i nic nigdy nie jest wysyłane do AI.
- **Nic nie jest włączone na początku.** Każdy przełącznik w Ustawieniach zaczyna się od pozycji wyłączonej, a żaden skrót klawiszowy nie jest ustawiony: wybierz swoje w Ustawieniach → Skróty klawiszowe (na przykład `Ctrl+PrintScreen` dla regionu).
- **Gdzie trafia zrzut ekranu:** przy wszystkich przełącznikach „Po zrzucie ekranu” wyłączonych, okno aplikacji się pojawia, a nowy zrzut ekranu znajduje się pod **Najnowsze** i w **Historii**, oznaczony jako „niezapisany”, z przyciskiem **Zapisz**. Ten, którego nie zapiszesz, jest usuwany przy zamknięciu aplikacji; włącz **Zachowaj w folderze zrzutów**, aby zachować każdy (w folderze zrzutów: C:\Users\<you>\aGolden\aGoldenCapture\Files).

Na Windows 11, jeśli skrót klawiszowy `PrintScreen` otwiera własne narzędzie Wykrawanie systemu Windows, Ustawienia proponują przekazanie tego klawisza aplikacji aGoldenCapture (wyłącza to Ustawienia → Dostępność → Klawiatura → „Użyj klawisza Print screen do otwierania przechwytywania ekranu”).
**Ustawienia → Skróty klawiszowe → Przejmij klawisz Print screen** (Windows 11, domyślnie wyłączone) robi to na stałe: wyłącza to samo
ustawienie systemu Windows (za pomocą `reg.exe`, w ustawieniach Twojego konta) i zwykły klawisz Print screen wykonuje to, co wybierzesz
(domyślnie region). Poprzednia wartość ustawienia jest zachowywana i przywracana przy wyłączeniu przełącznika, a także przy
Resetowaniu i Odinstalowaniu. Za każdym razem, gdy zmienia się to ustawienie, system Windows otrzymuje informację o zmianie ustawień klawiatury (ta sama wiadomość, którą wysyła
własna strona Ustawień systemu Windows, z programu pomocniczego aplikacji), dzięki czemu klawisz Print screen reaguje natychmiast; jeśli narzędzie systemu Windows nadal
się otwiera (lub nie wraca), wyloguj się z systemu Windows i zaloguj ponownie. Gdy aGoldenCapture nie działa, klawisz Print screen
nie wykonuje żadnej akcji. **Otwórz ustawienia Windows** poniżej otwiera tę stronę Ustawień systemu Windows, abyś mógł/mogła samodzielnie ją przełączyć lub sprawdzić.
**Ustawienia → Skróty klawiszowe → Zresetuj klawisze przechwytywania** służy na wypadek, gdyby klawisz przechwytywania przestał działać: zatrzymuje
zawieszone przechwytywanie (nigdy nie trwające nagrywanie) i przejmuje klawisze ponownie, bez zamykania aplikacji. Aplikacja wykonuje
to również automatycznie: gdy naciśnięto klawisz przechwytywania, a przechwytywanie było zawieszone przez 20 sekund (brak okna wyboru na ekranie, brak
nagrywania), zawieszone przechwytywanie jest porzucane i rozpoczyna się nowe; klawisz, którego nie udało się przejąć, jest
ponownie żądany co 15 sekund. Otwarte okno wyboru lub trwające nagrywanie nigdy nie są przerywane przez tę funkcję. Żadna z tych operacji nie zapisuje ani nie wysyła danych.
Na Linuxie niektóre środowiska graficzne (większość opartych na Wayland) nie pozwalają aplikacjom na ustawianie skrótów klawiszowych ani przechwytywanie ekranu bez pytania: użyj
przycisków w aplikacji lub ikony w zasobniku systemowym.

## Języki

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Wszystkie oprócz angielskiego zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie
sprawdzone: kilka linii może pozostać po angielsku lub brzmieć nieco sztywno. Poprawki są mile widziane (otwórz problem).

Aplikacja otwiera się w języku Twojego urządzenia, jeśli go obsługuje, a w przeciwnym razie po angielsku. **Ustawienia → Język** pozwala zmienić go w dowolnym momencie: to menu, które można zwinąć, z polem wyszukiwania, gdzie każdy język jest zapisany pod własną nazwą. Wszystkie teksty znajdują się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Szczególne podziękowania

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): ludzki mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): ludzki mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): ludzki mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): ludzki mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Przechwyć"></a><br><b>Przechwyć</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Ustawienia (WSZYSTKO WYŁĄCZONE, BRAK SKRÓTÓW KLAWISZY, WYMYŚLONE ŚCIEŻKI)"></a><br><b>Ustawienia (WSZYSTKO WYŁĄCZONE, BRAK SKRÓTÓW KLAWISZY, WYMYŚLONE ŚCIEŻKI)</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają interfejs aplikacji stworzony na podstawie tego kodu, wykonane w trybie podglądu. Ścieżki i pliki widoczne na zrzutach są fikcyjne (`C:\Users\You\…`).</sub>

## Pierwsze uruchomienie

Przy pierwszym otwarciu (oraz raz po aktualizacji) krótkie **Konfiguracja startowa** przeprowadza przez każde ustawienie, po jednym ekranie na raz. Nic się nie zmienia, jeśli tego nie zmienisz; **Pomiń konfigurację startową** pozostawia wszystko bez zmian, a Ustawienia → Konfiguracja startowa → **Uruchom ponownie konfigurację startową** wyświetla ją ponownie. **Pytaj przed zamknięciem** (Ustawienia, wyłączona) sprawia, że X i Zamknij najpierw pytają.

## Narzędzia

Zrzuty ekranu nie wymagają niczego więcej. **Nagraj GIF** oraz **edytor wideo / GIF** używają dwóch darmowych narzędzi, wymienionych w
**Ustawienia → Narzędzia** wraz z informacją, czy zostały znalezione, i do czego służą:

- **ffmpeg** (wymagane dla tych dwóch). Na systemie Windows przycisk **Pobierz** pobiera build ffmpeg od BtbN
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)). Na systemie Linux zainstaluj go za pomocą `sudo apt install ffmpeg`.
- **gifski** (opcjonalne, najlepsze wizualnie GIF-y; bez niego ffmpeg tworzy je). Przycisk **Pobierz** (Windows i Linux) pobiera
  je z [gifski's GitHub releases](https://github.com/ImageOptim/gifski).

Pobierz działa tylko wtedy, gdy go naciśniesz, i tylko po wskazaniu, który plik, jakiej wielkości i skąd. Plik jest najpierw weryfikowany
w oparciu o SHA-256 podany przez GitHub, a następnie umieszczany w wspólnym folderze narzędzi aGolden (nic nie jest instalowane w systemie).
Pobrania trafiają do folderu .downloads wewnątrz wspólnego folderu narzędzi aGolden, który jest opróżniany po każdym pobraniu. Każde narzędzie ma również przycisk **Strona internetowa**.

Narzędzia pobrane za pomocą **Pobierz** są przechowywane w jednym folderze, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Inne aplikacje aGolden używają tego samego folderu, więc narzędzie pobrane w jednej z nich zostanie znalezione przez pozostałe: pobierz je raz. Najpierw sprawdzany jest ten folder, następnie wybrany przez Ciebie plik, standardowe foldery instalacyjne oraz PATH.

Masz już gdzieś narzędzie? Aplikacja znajdzie je również w jego standardowych folderach instalacyjnych (najnowsza wersja najpierw), w folderach winget, Chocolatey i Scoop oraz na Twoim PATH. Albo naciśnij **Wybierz plik…**, aby wskazać swoją kopię (zapamiętywana tylko na tym urządzeniu; **Forget my choice** cofa to). Nigdy nie szuka w folderach własnych innych aplikacji. Jeśli brakuje narzędzia, Nagraj GIF i edytor wskażą, które, zamiast zawieść.

## Nie uruchamiaj jako administrator

aGoldenCapture nie wymaga uprawnień administratora, a [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) nie oferuje już otwierania go jako administratora. Jeśli otworzysz go w ten sposób samodzielnie (kliknij prawym przyciskiem → Uruchom jako administrator), **nagrywanie wideo lub GIF nie będzie działać**: Windows odmawia przekazania ekranu nagrańcy programu działającego jako administrator (ograniczenie silnika, na którym oparta jest aplikacja; zrzuty ekranu nie są dotknięte). Aplikacja informuje o tym, gdy do tego dojdzie: zamknij ją, otwórz w normalny sposób i nagraj ponownie. Gdy przechwytywania są sortowane według programu, program działający jako administrator jest nazywany swoją nazwą pliku.

## Instalacja

Pobierz najnowszy plik z [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases):

- **Windows:** `aGoldenCapture.exe` (nie wymaga instalacji).
- **Linux:** `aGoldenCapture.AppImage`: zezwól na jego uruchomienie jako programu (`chmod +x`), a następnie go uruchom.

Aplikacja sprawdza aktualizacje tylko na żądanie (Ustawienia → Check for updates) lub za każdym razem przy uruchamianiu, jeśli ta opcja jest włączona. Znaleźiona nowa wersja jest instalowana dopiero po naciśnięciu Aktualizuj, chyba że włączysz opcję **Install right away when I press Check for updates** (Ustawienia → Updates, domyślnie wyłączona).

Pliki .exe i AppImage działają z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: dane zapisywane przez aplikację znajdują się w jej własnym folderze (patrz [Where it keeps things](#where-it-keeps-things)), nigdy obok niego.

## Co wysyła przez internet

Samo w sobie: nic. Przy otwieraniu nic nie jest pobierane z internetu (sprawdzanie pisowni jest wyłączone). Twoje zrzuty ekranu i
nagrania nigdy nie opuszczają Twojego komputera. **Tekst z ekranu** używa własnego rozpoznawania tekstu systemu Windows, a **Odczytaj kod QR**
używa czytnika QR wewnątrz aplikacji: oba działają wyłącznie na Twoim komputerze i nigdy nie łączą się z internetem (kod QR zawierający link
otworzy się tylko wtedy, gdy klikniesz jego powiadomienie).

- **✨ AI** (tylko jeśli wybierzesz jedną, dodasz jej klucz i użyjesz jej w edytorze): obraz w edytorze (zmniejszony) i Twoje polecenie są wysyłane do wybranego AI: `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter), adres, który wpisałeś (Inna usługa), lub nigdzie poza tym komputerem (Na tym PC, `127.0.0.1:11434`). **Test** i **Odśwież** proszą tę usługę o listę modeli.
- **Kopia zapasowa do WebDAV / Nextcloud (tylko jeśli dodasz to miejsce):** kopia ustawień jest wysyłana na adres, który wpisałeś, z nazwą użytkownika i hasłem aplikacji, które podałeś.
- **Cała strona:** nie internet: przy włączonym przełączniku aplikacja nasłuchuje na `127.0.0.1` rozszerzenia w Twojej własnej przeglądarce, wyłącznie na tym komputerze.
- **Pobierz** (tylko gdy naciśniesz i potwierdzisz): pyta stronę wydań GitHub tego narzędzia (api.github.com) o najnowszy
  wersję, a następnie pobiera ten jeden plik.
- **Sprawdź aktualizacje:** pyta stronę Releases tego repozytorium o najnowszy wersję.
- **Strona internetowa:** otwiera stronę internetową narzędzia w Twojej przeglądarce, tylko gdy w nią klikniesz.
- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta wyświetla jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (domyślnie wyłączony) dodaje pasek, który przechodzi przez nie. Oba to
  zwykłe linki: nic nie jest pobierane ani wysyłane, dopóki nie klikniesz jednego z nich.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze Twojego konta Windows, `C:\Users\<you>\aGolden\aGoldenCapture`:
  `Settings` (jej ustawienia, lista historii, szkice niedokończonych edycji, Twoje klucze AI, jeśli je dodasz, lista błędów w `logs`, kopie zapasowe przechowywane na tym komputerze), `extension` (tylko przy włączonym przełączniku Full page), `Files` (Twoje przechwycone obrazy, chyba że wybierzesz inny folder w Ustawienia → Pliki) oraz, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (weryfikowany pod kątem SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na wspólnym PC ma własny.
- **Linux:** to samo, w `~/aGolden/aGoldenCapture`.
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenosić w dowolnym momencie: nic nie zależy od tego, gdzie się znajduje. Nigdy
  nie przenosi się sam.
- **Przechodzenie z wcześniejszej wersji:** jej ustawienia są przenoszone tutaj jednorazowo z `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`);
  stary folder jest usuwany dopiero po sprawdzeniu kopii. Folder plików używany przez wcześniejszą wersję, który nadal zawiera
  pliki, nadal jest używany (nic nie przenosi się samo). **Ustawienia → Pliki** następnie wyświetla ten folder jako *(starsza domyślna, nadal
  w użyciu)* z przyciskiem **Przenieś do folderu aGolden**: pyta, czy przenieść przechwycone obrazy, które aplikacja tam zapisała
  (**Przenieś je** / **Zostaw je tam, gdzie są**; wszystko inne w tym folderze pozostaje), a nowe przechwycone obrazy trafiają do `Files`.
- **Klucze (Twoje klucze AI) są przechowywane w zaszyfrowanej formie:** na Windows z własną ochroną konta Windows (DPAPI), na Linux w
  systemowym schowku kluczy (bez schowka kluczy: tylko podczas działania aplikacji, więc ponownie go wpiszesz za następnym razem).
  Jeden, który wcześniejsza wersja przechowywała w postaci jawnej, jest zaszyfrowany przy pierwszym odczycie.

**Ustawienia → Pliki → Zmień…** wybiera inny folder; **Użyj domyślnego** wraca do poprzedniego. Gdy go zmienisz, aplikacja pyta, czy przenieść to, co już zostało zapisane: przenoszone są tylko przechwycone obrazy, które tam zapisała (te z jej Historii); wszystko inne w tym folderze pozostaje, a jeśli nie ma niczego własnego, nie ma pytania. Ustawienia → **Folder tej aplikacji** → **Otwórz** pokazuje, gdzie znajduje się sama aplikacja.

## Co zapisuje na Twoim komputerze

Podczas działania aplikacji co około pół sekundy sprawdza dwa małe pliki notatek w swoim folderze `Settings`: `quit.txt`, pozostawiony przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, albo przez drugą kopię tej aplikacji, gdy wybierzesz jej **Force close** (otwarta kopia zamyka się wtedy w normalny sposób), oraz `raise.txt`, pozostawiony przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przechodzi na pierwszy plan). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałą notatkę przy starcie. Nic nie jest wysyłane do sieci.

Twoje przechwycone obrazy w C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux: ~/aGolden/aGoldenCapture/Files; lub folder, który wybierzesz; zrzuty ekranu tylko, gdy **Keep it in the captures
folder** jest włączone); w jego folderze `Settings`: jego ustawienia, lista historii, szkice niedokończonych edycji, Twoje klucze AI (tylko, jeśli dodasz jakieś), jego lista błędów (`logs\errors.txt`) oraz miejsce, w którym znajdują się narzędzia wybrane przez Wybierz plik…; podczas tworzenia GIF-a lub edycji, własny tymczasowy folder, usuwany po zakończeniu; pobrania narzędzi w folderze .downloads wewnątrz wspólnego folderu narzędzi aGolden (opróżniany po każdym pobraniu).

**Zmiany w systemie Windows (Windows 11, tylko przy włączonym Ustawienia → Skróty klawiszowe → Przejmij klawisz Print screen):** jedna wartość w ustawieniach Twojego własnego konta, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, ustawiona na 0 za pomocą własnego `reg.exe` systemu Windows. Poprzednia wartość jest zachowywana i przywracana, gdy wyłączysz przełącznik, a także przez Reset i Uninstall. Jeśli usuniesz aplikację ręcznie, gdy przełącznik jest włączony, wyłącz go najpierw lub ustaw tę wartość z powrotem samodzielnie (Ustawienia Windows → Dostępność → Klawiatura → *Użyj klawisza Print screen do otwierania przechwytywania ekranu*).

**Programy, które uruchamia (nowe):** `reg.exe` (tylko dla tego przełącznika: odczytuje, ustawia lub usuwa tę jedną wartość). Jego własny pomocnik informuje również Windows, że ustawienie się zmieniło, dzięki czemu Print screen reaguje natychmiast.

## Okna wyskakujące i okna poleceń

Każde pytanie i komunikat to własne okno wyskakujące aplikacji, w jej własnym stylu. Okno poleceń pojawia się tylko w dwóch przypadkach, a okno wyskakujące wewnątrz aplikacji informuje o tym wcześniej, podając, co robi: podczas instalowania aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu, gdy naciśnięczę Sprawdź aktualizacje**: własny wiersz poleceń systemu Windows czeka na zamknięcie aplikacji, zastępuje starą wersję .exe nową, ponownie otwiera aplikację i zamyka się) oraz dla **Resetuj aplikację** / **Odinstaluj** w strefie zagrożenia (zadanie kończy się po zamknięciu aplikacji).

**Wymuś zamknięcie** (oferowane, gdy otwierasz drugą kopię, podczas gdy jedna jest już otwarta): jeśli otwarta kopia działa jako administrator, a Windows odmawia jej zamknięcia, okno wyskakujące informuje o tym i najpierw pyta. Dopiero po naciśnięciu **Tak** aplikacja uruchamia Windows PowerShell raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetla własne pytanie) i zamknąć tę kopię; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Pytanie **Wyjść …?** (wyświetlane, gdy **Pytaj przed wyjściem** jest włączone) ma pole **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Wyjdź** wyłącza **Pytaj przed wyjściem**, a Ustawienia włączają je ponownie. Żadne inne okno wyskakujące nie ma takiego pola; strefa zagrożenia oraz wszystko, co przenosi lub usuwa pliki, pyta za każdym razem.

## Sprawdź to samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/`).
- **Budowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na własnych maszynach GitHub (Windows i Linux); nic nie jest wgrywane ręcznie. Każda wersja zawiera nazwę commita i link do dokładnego buildu.
- **Podpisane poświadczenia:** GitHub podpisuje rekord, który build utworzył każdy plik. Z użyciem [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 i VirusTotal:** każda wersja zawiera listę sum kontrolnych SHA-256 dla każdego pliku oraz link do skanu w VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada żadnego adresu, na który wysyłałaby dzienniki lub raporty.

## Usuwanie

> ⚠️ **Reset the app** i **Uninstall** nie można cofnąć: usuwają one historię przechwyceń, szkice niedokończonych edycji oraz ustawienia, wraz z Twoim kluczem API Claude. **Zapisane pliki pozostają**, chyba że zaznaczysz pole wyboru poniżej.

**Z aplikacji:** Ustawienia → **Danger zone** (ciemnoczerwona, zwinięta, dopóki jej nie rozwiniesz). Naciśnij przycisk 3 razy, a następnie aplikacja
zapyta jeszcze raz i pokaże dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Reset the app** opróżnia folder `Settings` i otwiera go ponownie.
- **Uninstall** usuwa foldery `Settings` i `bin`, skróty oraz uruchamianie z systemem Windows (Linux: przy logowaniu), a następnie informuje,
  gdzie znajduje się plik .exe (jest on usuwany tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Zapisane przechwycone obrazy pozostają**, chyba że zaznaczysz **Also delete my saved files (N files, X MB)** (domyślnie niezaznaczone). Folder,
  który wybrałeś samodzielnie, zawsze pozostaje. Folder aplikacji jest usuwany tylko wtedy, gdy nie ma w nim niczego.
- Oba najpierw przywracają ustawienie Windows *Use the Print screen key to open screen capture*, jeśli aplikacja je zmieniła.

**Ręcznie:**

**Windows:** Zamknij ją (także z zasobnika systemowego) i usuń `aGoldenCapture.exe` tam, gdzie go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenCapture`
(jego folder `Files` zawiera to, co zapisałeś: zachowaj go, jeśli chcesz). Jeśli włączyłeś *Start with Windows*, najpierw go wyłącz. Jeśli włączyłeś *Przejmij klawisz Print screen*, najpierw go również wyłącz. Narzędzia pobrane przez *Pobierz* znajdują się w `%LOCALAPPDATA%\aGolden tools` (inne aplikacje aGolden również z nich korzystają: usuń je tylko wtedy, gdy żadna z nich ich nie potrzebuje).

**Linux:** Zamknij ją (także z zasobnika systemowego) i usuń `aGoldenCapture.AppImage`, a następnie `~/aGolden/aGoldenCapture`. Jeśli włączyłeś *Start when I sign in*,
najpierw go wyłącz (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w systemowym kluczniku pozostaje tam, dopóki nie usuniesz
go za pomocą aplikacji do zarządzania klucznikiem pulpitu. Narzędzia znajdują się w `~/.local/share/aGolden tools`.

## Licencje

ffmpeg i gifski nie są częścią aplikacji: pobierasz je samodzielnie, od ich twórców, na podstawie ich własnych licencji
(ffmpeg: GPL w buildach BtbN; gifski: AGPL-3.0). Plik licencyjny narzędzia jest przechowywany obok niego w folderze aplikacji,
jeśli jego pobieranie go zawiera.

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md). W aplikacji: **Ustawienia → Zaproponuj pomysł lub zgłoś błąd** (otwiera tę stronę; sama aplikacja niczego nie wysyła).

## Licencja

MIT, zobacz [LICENSE](LICENSE) (ffmpeg i gifski mają własne, powyżej). Projekt hobbystyczny, dostarczany „jaki jest”, bez gwarancji.
