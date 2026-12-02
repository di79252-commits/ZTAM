# Laboratorium 7 – Galeria zdjęć: kamera, pamięć urządzenia, geolokalizacja i REST API

## 1. Opis projektu

Celem laboratorium było stworzenie aplikacji mobilnej typu galeria zdjęć z wykorzystaniem Ionic React oraz Capacitor.

Aplikacja umożliwia wykonywanie zdjęć, zapisywanie ich w pamięci urządzenia, odczytywanie lokalizacji geograficznej oraz pobieranie aktualnej temperatury z internetowego API Open-Meteo.

Projekt działa w przeglądarce internetowej oraz na urządzeniach z systemem Android.

## 2. Wykorzystane technologie

- **Ionic React** – budowa interfejsu aplikacji.
- **TypeScript** – implementacja logiki aplikacji.
- **Capacitor** – dostęp do funkcji urządzenia.
- **Camera** – wykonywanie zdjęć.
- **Filesystem** – zapisywanie zdjęć w pamięci urządzenia.
- **Preferences** – przechowywanie listy zapisanych zdjęć.
- **Geolocation** – odczytywanie współrzędnych geograficznych.
- **Open-Meteo API** – pobieranie aktualnej temperatury.
- **Android Studio** – budowanie i uruchamianie aplikacji na Androidzie.

## 3. Wykonane zadania

### Zadanie 1. Robienie zdjęć – Camera

Utworzono galerię zdjęć dostępną na drugiej zakładce aplikacji. Dodano przycisk aparatu umożliwiający wykonanie zdjęcia.

Do obsługi aparatu wykorzystano bibliotekę `@capacitor/camera`. Zdjęcia są wyświetlane w galerii w postaci siatki.

W przeglądarce można wykonać zdjęcie za pomocą dostępnej kamery lub wybrać obraz z dysku komputera.

### Zadanie 2. Zapisywanie zdjęć – Filesystem i Preferences

Dodano trwałe zapisywanie zdjęć i listy zdjęć.

- Filesystem zapisuje pliki ze zdjęciami w pamięci urządzenia.
- Preferences przechowuje listę zdjęć w formacie JSON.
- useEffect odczytuje zapisane dane po uruchomieniu aplikacji.

Dzięki temu zdjęcia nie znikają po odświeżeniu strony ani po ponownym uruchomieniu aplikacji.

### Zadanie 3. Lokalizacja zdjęcia – Geolocation

Dodano pobieranie współrzędnych geograficznych w momencie wykonywania zdjęcia.

Wykorzystano `Geolocation.getCurrentPosition()` z opcją `enableHighAccuracy: true` oraz limitem oczekiwania 20 sekund.

Pod zdjęciem wyświetlana jest szerokość i długość geograficzna zaokrąglona do czterech miejsc po przecinku.

W przypadku braku zgody na lokalizację lub niedostępności danych zdjęcie może zostać zapisane bez współrzędnych.

W przeglądarce lokalizację można ustawić ręcznie w narzędziach deweloperskich Chrome, w panelu Sensors.

### Zadanie 4. Pogoda w chwili wykonania zdjęcia – REST API

Dodano pobieranie aktualnej temperatury z serwisu Open-Meteo.

Zapytanie wykonywane jest za pomocą funkcji `fetch()`:

`https://api.open-meteo.com/v1/forecast?latitude=LAT&longitude=LON&current=temperature_2m`

W miejsce `LAT` i `LON` przekazywane są współrzędne pobrane przez Geolocation.

Temperatura odczytywana jest z pola `current.temperature_2m` odpowiedzi JSON.

Pod zdjęciem wyświetlane są współrzędne oraz temperatura w stopniach Celsjusza.

Poprawność komunikacji z API sprawdzono w narzędziach deweloperskich przeglądarki, w zakładce Network.

### Zadanie 5. Uruchomienie aplikacji na Androidzie

Przygotowano projekt platformy Android z wykorzystaniem Capacitor i Android Studio.

Dodano wymagane uprawnienia lokalizacyjne w pliku `AndroidManifest.xml`:

- `ACCESS_COARSE_LOCATION`
- `ACCESS_FINE_LOCATION`
- `android.hardware.location.gps`

Aplikację zbudowano i uruchomiono na telefonie z systemem Android.

Sprawdzono wykonywanie zdjęć za pomocą aparatu telefonu, odczytywanie lokalizacji GPS, pobieranie temperatury oraz zachowanie zapisanych zdjęć po ponownym uruchomieniu aplikacji.

## 4. Uruchomienie aplikacji w przeglądarce

Wymagane jest zainstalowanie Node.js oraz Ionic CLI.

W terminalu należy przejść do folderu `lab_07` i wykonać:

```bash
npm install
ionic serve
```

Aplikacja zostanie uruchomiona w przeglądarce pod adresem wyświetlonym w terminalu, zwykle:

`http://localhost:8100`

Aby przetestować wygląd mobilny, należy otworzyć narzędzia deweloperskie przeglądarki (F12), a następnie włączyć widok urządzenia mobilnego (Ctrl + Shift + M).

W celu ustawienia lokalizacji testowej można skorzystać z panelu Sensors w Chrome:

1. Otworzyć DevTools.
2. Wybrać More tools → Sensors.
3. W polu Location wybrać Berlin lub Other.
4. W przypadku Other podać własne współrzędne.
5. Odświeżyć aplikację i wykonać nowe zdjęcie.

## 5. Uruchomienie aplikacji na Androidzie

Do uruchomienia aplikacji potrzebne są Android Studio, Android SDK oraz JDK 21.

W folderze `lab_07` należy wykonać:

```bash
ionic build
ionic cap sync
ionic cap open android
```

Następnie w Android Studio należy poczekać na synchronizację Gradle, wybrać podłączony telefon lub emulator i kliknąć Run.

W przypadku telefonu należy włączyć Debugowanie USB oraz zezwolić na instalowanie aplikacji przez USB, jeśli wymaga tego urządzenie.

Po uruchomieniu aplikacji należy:

1. Włączyć lokalizację w telefonie.
2. Wykonać zdjęcie aparatem.
3. Zaakceptować zdjęcie.
4. Zezwolić aplikacji na dostęp do lokalizacji.
5. Sprawdzić wyświetlane współrzędne i temperaturę.
6. Zamknąć aplikację i uruchomić ją ponownie, aby sprawdzić trwałość zapisanych zdjęć.

Po każdej zmianie kodu przeznaczonego dla Androida należy ponownie wykonać:

```bash
ionic build
ionic cap sync
```

## 6. Zrzuty ekranu

Zrzuty ekranu dokumentujące wykonanie laboratorium znajdują się w folderze `screenshots/`.

1. **[01_Galeria_Przegladarka.png](screenshots/01_Galeria_Przegladarka.png)** – galeria uruchomiona w przeglądarce w widoku telefonu. Widoczne zdjęcia, współrzędne geograficzne oraz temperatura.
2. **[02_OpenMeteo_Network.png](screenshots/02_OpenMeteo_Network.png)** – zapytanie do Open-Meteo i odpowiedź JSON w narzędziach deweloperskich przeglądarki, w zakładce Network.
3. **[03_Aplikacja_Android.png](screenshots/03_Aplikacja_Android.png)** – aplikacja uruchomiona na telefonie z systemem Android, z widoczną galerią zdjęć i danymi lokalizacyjnymi oraz pogodowymi.


## 7. Podsumowanie

W ramach laboratorium wykonano aplikację galerii zdjęć z wykorzystaniem Ionic React i Capacitor.

Zaimplementowano wykonywanie zdjęć, ich trwałe zapisywanie, odczytywanie lokalizacji geograficznej oraz pobieranie aktualnej temperatury z zewnętrznego REST API Open-Meteo.

Aplikację uruchomiono w przeglądarce oraz na telefonie z systemem Android. Sprawdzono również poprawność pobierania danych pogodowych i zachowanie zapisanych zdjęć po ponownym uruchomieniu aplikacji.


