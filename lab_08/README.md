# Laboratorium 8 – Flutter: Generator nazw

## Opis aplikacji

Aplikacja generuje losowe pary angielskich słów, które mogą posłużyć jako propozycje nazw. Użytkownik może przewijać listę, zaznaczać wybrane pary serduszkami i przeglądać zapisane propozycje na osobnym ekranie.

## Uruchomienie aplikacji

Wymagany jest zainstalowany Flutter oraz skonfigurowane środowisko Android.

Pobranie zależności:

```bash
flutter pub get
```

Uruchomienie aplikacji:

```bash
flutter run
```

Aby uruchomić aplikację na emulatorze Androida, można użyć:

```bash
flutter run -d emulator-5554
```

## Funkcjonalności

- Generowanie losowych par angielskich słów.
- Przewijana lista propozycji.
- Dodawanie i usuwanie ulubionych za pomocą serduszek.
- Wyświetlanie zapisanych par na ekranie Saved Suggestions.
- Nawigacja pomiędzy ekranami.
- Motyw aplikacji z morskim paskiem aplikacji.

## Zrzuty ekranu

### Generator nazw

![Generator nazw](screenshots/zadanie1-generator.png)

### Zapisane propozycje – Saved Suggestions

![Zapisane propozycje](screenshots/zadanie2-ulubione.png)