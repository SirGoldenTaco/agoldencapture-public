<!-- source-sha256: 4652ab602d19bf42b8f23ee36101dcc3a56f16f9e0b5f3689e1a5c722e642231 -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

# aGoldenCapture

Zrzuty ekranu, nagrania ekranu i edytor, w stylu ShareX. Działa na Windows i Linux. Wszystko pozostaje na twoim
komputerze: nic nie jest przesyłane.

- **Capture:** obszar (przeciągnij obszar; w Windows kliknij okno, a zaznaczenie dopasuje się do niego), określony obszar (ten sam obszar za każdym razem), aktywne okno (Windows), cały ekran lub ze schowka. Powiększenie pokazuje dokładny piksel.
- **Record** ekran lub obszar jako wideo MP4 (z dźwiękiem komputera, jeśli go włączysz), wstrzymuj i wznawiaj nagrywanie lub **Record GIF**: nagranie jest zapisywane jako GIF na komputerze.
- **Keep aGoldenCapture out of captures** (Ustawienia → Nagrywanie, domyślnie wyłączone): podobnie jak w OBS, okno pozostaje otwarte, ale nigdy nie pojawia się na zrzutach ekranu ani nagraniach, również nie w przechwytywaniach innych aplikacji ani udostępnianiu ekranu. Ta wersja wyłącza to raz przy pierwszym otwarciu, nawet jeśli było wcześniej włączone.
- **Tools:** wybierz kolor (kopiuje jego kod), odczytaj kod QR, tekst z ekranu (własne rozpoznawanie tekstu Windows, tylko Windows).
- **The editor:** kadruj, strzałki, linie, prostokąty, koła, długopis, zakreślacz, tekst, numerowane kroki, rozmycie i pikselacja, z warstwami, cofaj i powtarzaj. Następnie Zapisz, Zapisz jako, Kopiuj lub Przypnij (utrzymuje na górze wszystkiego).
- **The video / GIF editor:** podziel nagranie na części, usuń lub zmień ich kolejność, kadruj, zmień rozmiar, prędkość, odwróć, z dźwiękiem lub bez, a następnie zapisz kopię MP4 lub GIF (oryginał nigdy nie jest zmieniany).
- **History** zawiera listę wszystkich przechwyconych elementów na tym komputerze, z Roboczymi wersjami do edycji, które zapisałeś, aby dokończyć później.
- **✨ Claude** (opcjonalne, domyślnie wyłączone: Ustawienia → Claude, z własnym kluczem API Claude): w edytorze skopiuj tekst z obrazu, przetłumacz go, wyjaśnij, nazwij lub **Hide personal info** (rozmywa imiona, adresy e-mail, numery i twarze, które znajdzie). Płacisz Anthropic za to, za każde żądanie.
- **AI pozostaje niewidoczne, dopóki go nie chcesz.** Ustawienia → **Show AI features** domyślnie wyłączone: dopóki go nie włączysz, nic o AI nie pojawia się nigdzie w aplikacji, każde ustawienie AI jest wyłączone i nic nigdy nie jest wysyłane do AI.
- **Nic nie jest włączone domyślnie.** Każdy przełącznik w Ustawieniach jest domyślnie wyłączony i nie ustawiono żadnego skrótu klawiszowego: wybierz swój w Ustawieniach → Skróty klawiszowe (na przykład `Ctrl+PrintScreen` dla obszaru).
- **Gdzie trafia zrzut ekranu:** przy każdym wyłączonym przełączniku „Po zrzucie ekranu” pojawia się okno aplikacji, a nowy zrzut ekranu znajduje się w sekcji **Latest** i w **History**, oznaczony jako „niezapisany”, z przyciskiem **Save**. Ten, którego nie zapiszesz, zostanie usunięty po zamknięciu aplikacji; włącz **Keep it in the captures folder**, aby zachować każdy zrzut (w folderze zrzutów: C:\Users\<you>\aGolden\aGoldenCapture\Files).

Na Windows 11, jeśli skrót `PrintScreen` otwiera wbudowane narzędzie do wycinania systemu Windows, Ustawienia oferują przekazanie tego klawisza do
aGoldenCapture (wyłącza Ustawienia → Dostępność → Klawiatura → „Używaj klawisza Print Screen do otwierania wycinania ekranu”).
**Ustawienia → Skróty → Przejmij klawisz Print Screen** (Windows 11, domyślnie wyłączone) robi to na stałe: wyłącza to samo
ustawienie systemu Windows (za pomocą `reg.exe`, w ustawieniach Twojego konta) i zwykły klawisz Print Screen robi to, co wybierzesz
(domyślnie region). Poprzednia wartość ustawienia jest zapamiętywana i przywracana po wyłączeniu przełącznika, a także podczas Resetowania i
Odinstalowywania. Za każdym razem, gdy zmienia to ustawienie, system Windows jest informowany o zmianie ustawień klawiatury (tą samą wiadomość, którą wysyła własna strona Ustawień systemu Windows, z programu pomocniczego aplikacji), więc Print Screen reaguje od razu; jeśli narzędzie systemu Windows nadal
się otwiera (lub nie wraca), wyloguj się z systemu Windows i zaloguj ponownie. Gdy aGoldenCapture nie działa, Print Screen
nic nie robi. **Otwórz ustawienie Windows** znajdujące się poniżej, aby samodzielnie je przełączyć lub sprawdzić.
**Ustawienia → Skróty → Zresetuj klawisze przechwytywania** służy do sytuacji, gdy klawisz przechwytywania przestaje działać: zatrzymuje przechwytywanie
które się zacięło (nigdy nie trwa nagrywanie) i ponownie przejmuje klawisze, bez zamykania aplikacji. Aplikacja robi to również samodzielnie: gdy klawisz przechwytywania zostanie naciśnięty, a przechwytywanie zostanie zablokowane przez 20 sekund (brak selektora na ekranie, brak nagrywania), zablokowane przechwytywanie zostanie porzucone, a nowe się rozpocznie; klawisza, którego nie udało się przejąć, jest
ponownie proszony co 15 sekund. Otwarty selektor lub nagrywanie nigdy nie zostaną przerwane przez to. Nic nie jest zapisywane ani wysyłane przez żadne z nich.
Na Linuksie niektóre środowiska graficzne (większość korzystających z Waylanda) nie pozwalają aplikacjom na posiadanie skrótów klawiszowych ani przechwytywanie ekranu bez pytania: użyj przycisków w aplikacji lub ikony w zasobniku systemowym.

## Języki

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 i 繁體中文. Wszystkie poza angielskim zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie sprawdzone: kilka linii może pozostać w języku angielskim lub brzmieć nieco sztywno. Poprawki mile widziane (utwórz zgłoszenie).

Aplikacja otwiera się w języku Twojego urządzenia, jeśli go posiada, w przeciwnym razie w języku angielskim. **Ustawienia → Język** zmienia go w dowolnym momencie: menu, które można zwinąć, z polem wyszukiwania, każdy język zapisany własnym nazewnictwem. Każdy tekst znajduje się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Specjalne podziękowania

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): ludzki mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): ludzki mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): ludzki mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): ludzki mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/capture-capture-dark.png"><img src="docs/screenshots/capture-capture-dark.png" width="420" alt="Capture"></a><br><b>Capture</b></td><td align="center" valign="top"><a href="docs/screenshots/capture-settings-dark.png"><img src="docs/screenshots/capture-settings-dark.png" width="420" alt="Settings (everything off, no hotkeys, made-up paths)"></a><br><b>Settings (everything off, no hotkeys, made-up paths)</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają interfejs aplikacji stworzony na podstawie tego kodu, wykonane w trybie podglądu. Ścieżki i pliki wyświetlane są fikcyjne (`C:\Users\You\…`).</sub>

## Pierwsze uruchomienie

Za pierwszym uruchomieniem (i raz po aktualizacji) krótki **Kreator konfiguracji początkowej** przeprowadzi Cię przez każde ustawienie, jeden ekran na raz. Nic się nie zmienia, chyba że zmienisz to samodzielnie; **Pomiń kreator konfiguracji początkowej** pozostawi wszystko bez zmian, a Ustawienia → Kreator konfiguracji początkowej → **Uruchom kreator konfiguracji początkowej ponownie** wyświetli go ponownie. **Zapytaj przed zamknięciem** (Ustawienia, wyłączone) spowoduje wyświetlenie zapytania przez X i Zamknij.

## Narzędzia

Zrzuty ekranu nie wymagają dalszych wyjaśnień. **Record GIF** i **edytor wideo / GIF** korzystają z dwóch darmowych narzędzi, wymienionych w
**Settings → Tools** wraz z informacją, czy zostały znalezione i do czego służą:

- **ffmpeg** (wymagane dla obu). Na Windows, **Pobierz** pobiera kompilację ffmpeg od BtbN
  ([BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)). Na Linux, zainstaluj go za pomocą `sudo apt install ffmpeg`.
- **gifski** (opcjonalne, tworzy najlepsze GIF-y; bez niego ffmpeg je tworzy). **Pobierz** (Windows i Linux) pobiera
  je z [gifski's GitHub releases](https://github.com/ImageOptim/gifski).

**Pobierz** działa tylko po naciśnięciu i dopiero po wskazaniu pliku, jego rozmiaru i źródła. Plik jest najpierw sprawdzany
pod kątem SHA-256 podanego przez GitHub, a następnie umieszczany w wspólnym folderze narzędzi aGolden (nic nie jest instalowane w systemie).
Pobrane pliki trafiają do folderu .downloads wewnątrz wspólnego folderu narzędzi aGolden, który jest czyszczony po każdym pobraniu. Każde narzędzie ma również przycisk **Its website** (Jego strona internetowa).

Narzędzia pobrane za pomocą **Pobierz** są przechowywane w jednym folderze, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Inne aplikacje aGolden używają tego samego folderu, więc narzędzie pobrane w jednej z nich będzie widoczne dla pozostałych: pobierz je tylko raz. Najpierw szuka w nim, następnie w wybranym pliku, standardowych folderach instalacyjnych i PATH.

Masz już narzędzie gdzie indziej? Aplikacja znajduje je również w standardowych folderach instalacyjnych (najnowsza wersja jest wyszukiwana jako pierwsza), w folderach winget, Chocolatey i Scoop oraz w PATH. Możesz również nacisnąć **Choose a file…** (Wybierz plik…) aby wskazać swoją kopię (zapamiętana tylko na tym urządzeniu; **Forget my choice** (Zapomnij mój wybór) cofa to). Nigdy nie szuka w folderach innych aplikacji. Jeśli narzędzie jest brakujące, Record GIF i edytor informują, którego brakuje, zamiast się nie uruchamiać.

## Nie uruchamiaj jako administrator

aGoldenCapture nie wymaga uprawnień administratora, a [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) nie oferuje już uruchamiania go jako administrator. Jeśli uruchomisz go
w ten sposób samodzielnie (prawy przycisk myszy → Uruchom jako administrator), **nagrywanie wideo lub GIF-a nie będzie działać**: Windows odmawia
przekazania ekranu do rejestratora programu uruchomionego jako administrator (ograniczenie silnika, na którym zbudowana jest aplikacja; zrzuty ekranu nie są dotknięte). Aplikacja informuje o tym, gdy to się zdarzy: zamknij ją, uruchom normalnie i nagraj ponownie.
Gdy przechwyty są sortowane według programu, program, który sam działa jako administrator, jest nazywany jego nazwą pliku.

## Install

Pobierz najnowszy plik ze strony [Releases](https://github.com/SirGoldenTaco/agoldencapture-public/releases):

- **Windows:** `aGoldenCapture.exe` (nie wymaga instalacji).
- **Linux:** `aGoldenCapture.AppImage`: zezwól na uruchomienie jako program (`chmod +x`), a następnie uruchom go.

Aplikacja sprawdza dostępność aktualizacji tylko wtedy, gdy poprosisz (Ustawienia → Sprawdź aktualizacje) lub za każdym razem, gdy się otwiera, jeśli włączysz tę opcję. Nowa wersja, którą znajdzie, jest instalowana tylko po naciśnięciu Aktualizuj, chyba że włączysz **Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje** (Ustawienia → Aktualizacje, domyślnie wyłączone).

Plik .exe i AppImage uruchamiają się z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: aplikacja przechowuje dane w
swoim własnym folderze (zobacz [Gdzie przechowuje dane](#where-it-keeps-things)), nigdy obok niego.

## Co wysyła przez internet

Samo w sobie: nic. Nic nie jest ładowane z internetu po uruchomieniu (wyłączony jest sprawdzacz pisowni). Twoje zrzuty ekranu i
nagrania nigdy nie opuszczają twojego komputera. **Tekst z ekranu** korzysta z wbudnej funkcji rozpoznawania tekstu w Windows, a **Odczyt kodu QR**
używa czytnika kodów QR wewnątrz aplikacji: oba działają tylko na twoim komputerze i nigdy nie łączą się z internetem (kod QR zawierający link otwiera go tylko, jeśli klikniesz jego powiadomienie).

- **✨ Claude** (tylko jeśli go włączysz, dodasz swój klucz i użyjesz go w edytorze): obraz w edytorze (zmniejszony) i to, o co poprosiłeś, są wysyłane do API Anthropic z twoim kluczem.
- **Pobierz** (tylko po naciśnięciu i potwierdzeniu): sprawdza stronę wydań GitHub dla tego narzędzia (api.github.com) w poszukiwaniu najnowszej
  wersji, a następnie pobiera ten jeden plik.
- **Sprawdź dostępność aktualizacji:** sprawdza stronę Wydań tego repozytorium w poszukiwaniu najnowszej wersji.
- **Strona internetowa:** otwiera stronę internetową narzędzia w twojej przeglądarce, tylko po kliknięciu.
- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta wyświetla jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (wyłączony domyślnie) dodaje pasek, który przechodzi przez nie. Oba to
  zwykłe linki: nic nie jest ładowane ani wysyłane, dopóki nie klikniesz jednego.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze w Twoim koncie Windows: `C:\Users\<you>\aGolden\aGoldenCapture`:
  `Settings` (jej ustawienia, lista historii, szkice nieukończonych edycji, Twój klucz API Claude, jeśli go dodasz), `Files` (Twoje zrzuty, chyba że wybierzesz inny folder w Ustawienia → Pliki) i, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (sprawdzany pod kątem jego
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na współdzielonym komputerze ma swój własny.
- **Linux:** to samo, w `~/aGolden/aGoldenCapture`.
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenieść w dowolnym momencie: nic od tego nie zależy. Nigdy
  nie przesuwa się samodzielnie.
- **Migracja ze starszej wersji:** jej ustawienia są przenoszone tutaj raz z `%APPDATA%\aGoldenCapture` (Linux `~/.config/aGoldenCapture`);
  stary folder jest usuwany dopiero po sprawdzeniu kopiowania. Folder z plikami, którego używała starsza wersja i który nadal zawiera
  pliki, pozostaje używany (nic nie przesuwa się samodzielnie). **Ustawienia → Pliki** wyświetla ten folder jako *(starsze ustawienie domyślne, nadal
  używane)* z przyciskiem **Przenieś do folderu aGolden**: pyta, czy przenieść zrzuty, które aplikacja tam zapisała
  (**Przenieś je** / **Zostaw je w miejscu**; wszystko inne w tym folderze pozostaje), a nowe zrzuty trafiają do `Files`.
- **Klucze (Twój klucz API Claude) są przechowywane w postaci zaszyfrowanej:** w systemie Windows za pomocą wbudowanej ochrony konta Windows (DPAPI), w systemie Linux w
  systemowym keyringu (bez keyringu: tylko podczas działania aplikacji, więc wpisujesz go ponownie następnym razem).
  Klucz ze starszej wersji przechowywany w postaci zwykłego tekstu jest szyfrowany za pierwszym razem, gdy jest odczytywany.

**Ustawienia → Pliki → Zmień…** wybiera inny folder; **Użyj domyślnego** wraca do ustawień domyślnych. Po zmianie aplikacja pyta, czy przenieść już zapisane dane: tylko zrzuty, które tam zapisała (te w jej historii) zostaną przeniesione; wszystko inne w tym folderze pozostaje, a jeśli tam nic nie ma, nic nie jest pytane. Ustawienia → **Folder aplikacji** → **Otwórz** pokazuje, gdzie znajduje się sama aplikacja.

## Co zapisuje na twoim komputerze

Podczas działania aplikacja sprawdza około dwa razy na sekundę, czy w swoim folderze `Settings` znajdują się dwa małe pliki tekstowe: `quit.txt`, pozostawiony przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugą kopię tej aplikacji, gdy wybierzesz **Wymuś zamknięcie** (otwarta kopia wtedy zamyka się normalnie), oraz `raise.txt`, pozostawiony przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przenosi ją na wierzch). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałości przy starcie. Nic nie wysyła do internetu.

Twoje zrzuty w C:\Users\<you>\aGolden\aGoldenCapture\Files (Linux: ~/aGolden/aGoldenCapture/Files; lub wybrany przez Ciebie folder; zrzuty tylko wtedy, gdy włączona jest opcja **Zachowaj w folderze zrzutów**); w swoim folderze `Settings`: ustawienia, lista historii, szkice niedokończonych edycji, Twój klucz API Claude (tylko jeśli go dodasz) oraz lokalizację narzędzi wybranych za pomocą Wybierz plik…; podczas tworzenia GIF-a lub edycji, tymczasowy folder, usuwany po zakończeniu; pobrane narzędzia w folderze .downloads wewnątrz współdzielonego folderu narzędzi aGolden (czyszczony po każdym pobraniu).

**Zmiany w Windows (Windows 11, tylko z włączonym Ustawienia → Skróty klawiszowe → Przejmij klawisz Print Screen):** jedna wartość w ustawieniach Twojego konta, `HKEY_CURRENT_USER\Control Panel\Keyboard\PrintScreenKeyForSnippingEnabled`, ustawiana na 0 za pomocą `reg.exe` systemu Windows. Poprzednia wartość jest zapamiętywana i przywracana po wyłączeniu przełącznika, a także przez Reset i Odinstaluj. Jeśli usuniesz aplikację ręcznie, gdy przełącznik jest włączony, najpierw wyłącz go lub ustaw tę wartość ręcznie (Ustawienia Windows → Dostępność → Klawiatura → *Używaj klawisza Print Screen do uruchamiania narzędzia do robienia zrzutów ekranu*).

**Programy, które uruchamia (nowe):** `reg.exe` (tylko dla tego przełącznika: odczytuje, ustawia lub usuwa tę jedną wartość). Jego pomocnik informuje również Windows, że ustawienie zostało zmienione, więc Print Screen reaguje od razu.

## Okna wyskakujące i okna poleceń

Każde pytanie i wiadomość to własne okno wyskakujące aplikacji, o własnym wyglądzie. Okno poleceń pojawia się tylko w dwóch przypadkach, a okno wyskakujące w aplikacji informuje o tym wcześniej, co robi: podczas instalacji aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje**: własne okno poleceń Windows czeka na zamknięcie aplikacji, umieszcza nową wersję w miejscu starego .exe, otwiera aplikację ponownie i zamyka się), oraz dla **Zresetuj aplikację** / **Odinstaluj** w Strefie Zagrożenia (kończy zadanie po zamknięciu aplikacji).

**Wymuś zamknięcie** (oferowane po otwarciu drugiej kopii, gdy jedna już działa): jeśli otwarta kopia działa jako administrator i Windows odmawia jej zamknięcia, pojawia się okno wyskakujące z informacją i prośbą o potwierdzenie. Dopiero po naciśnięciu **Tak** aplikacja uruchamia Windows PowerShell raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetla własne pytanie) i zamknąć tę kopię; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Pytanie **Czy na pewno zamknąć…?** (wyświetlane, gdy włączona jest opcja **Zapytaj przed zamknięciem**) ma pole wyboru **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Zamknij** wyłącza opcję **Zapytaj przed zamknięciem**, a Ustawienia pozwalają ją ponownie włączyć. Żadne inne okno wyskakujące nie ma takiego pola wyboru; Strefa Zagrożenia i wszystko, co przenosi lub usuwa pliki, pytają za każdym razem.

## Sprawdzenie samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/`).
- **Zbudowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na maszynach samego GitHub (Windows i Linux); nic nie jest przesyłane ręcznie. Każda wersja podaje nazwę commita i linkuje do dokładnego procesu budowania.
- **Podpisane potwierdzenia:** GitHub podpisuje rekord, który plik został zbudowany z którego procesu. Za pomocą [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenCapture.exe -R SirGoldenTaco/agoldencapture-public
  gh attestation verify aGoldenCapture.AppImage -R SirGoldenTaco/agoldencapture-public
  ```

- **SHA-256 i VirusTotal:** każda wersja zawiera sumę SHA-256 każdego pliku oraz link do skanu VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada adresu do wysyłania logów ani raportów.

## Usuwanie

> ⚠️ **Zresetuj aplikację** i **Odinstaluj** są nieodwracalne: usuwają historię przechwytywania, szkice nieukończonych edycji i ustawienia, wraz z Twoim kluczem API Claude. **Zapisane pliki pozostają** chyba że zaznaczysz poniższe pole.

**Z poziomu aplikacji:** Ustawienia → **Strefa zagrożenia** (ciemnoczerwona, zwinięta, dopóki jej nie otworzysz). Naciśnij przycisk 3 razy, a następnie aplikacja
zadaje pytanie jeszcze raz i pokazuje dokładnie, co zostanie usunięte, a co pozostanie; nic się nie dzieje, dopóki nie powiesz Tak.

- **Zresetuj aplikację** opróżnia folder `Settings` i otwiera go ponownie.
- **Odinstaluj** usuwa foldery `Settings` i `bin`, skróty oraz uruchamianie wraz z Windows (Linux: przy logowaniu), a następnie informuje
  o lokalizacji .exe (zostanie usunięty tylko, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Zapisane przechwyty pozostają**, chyba że zaznaczysz **Usuń również moje zapisane pliki (N plików, X MB)** (domyślnie odznaczone). Folder,
  który wybrałeś, zawsze pozostaje. Folder aplikacji znika tylko, gdy nic w nim nie zostanie.
- Obydwa najpierw przywracają ustawienie Windows *Użyj klawisza Print Screen do otwarcia przechwytywania ekranu*, jeśli aplikacja je zmieniła.

**Ręcznie:**

**Windows:** Zamknij ją (również z zasobnika systemowego) i usuń `aGoldenCapture.exe` gdziekolwiek go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenCapture`
(folder `Files` zawiera zapisane dane: zachowaj go, jeśli chcesz). Jeśli włączyłeś *Uruchom z Windows*, wyłącz go najpierw. Jeśli włączyłeś *Przejmij klawisz Print Screen*, wyłącz go najpierw również. Narzędzia, które otrzymałeś z *Pobierz*, znajdują się w `%LOCALAPPDATA%\aGolden tools` (inne aplikacje aGolden również z nich korzystają: usuń go tylko, jeśli żadna ich nie potrzebuje).

**Linux:** Zamknij ją (również z zasobnika systemowego) i usuń `aGoldenCapture.AppImage`, a następnie `~/aGolden/aGoldenCapture`. Jeśli włączyłeś *Uruchamiaj przy logowaniu*,
wyłącz go najpierw (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w menedżerze kluczy systemu pozostaje tam, dopóki nie usuniesz
go za pomocą aplikacji do zarządzania kluczami pulpitu. Narzędzia znajdują się w `~/.local/share/aGolden tools`.

## Licencje

ffmpeg i gifski nie są częścią aplikacji: musisz pobrać je samodzielnie od ich twórców, na zasadach ich licencji
(ffmpeg: GPL w kompilacjach BtbN; gifski: AGPL-3.0). Plik licencji narzędzia jest przechowywany obok niego w folderze aplikacji, jeśli jego
pobranie go zawiera.

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md).

## Licencja

MIT, zobacz [LICENSE](LICENSE) (ffmpeg i gifski mają swoje własne, powyżej). Projekt hobbystyczny, udostępniany w takiej postaci, w jakiej jest, bez gwarancji.
