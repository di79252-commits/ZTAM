Laboratorium 6 – Nawigacja, wspólny stan i formularze w Ionic React
1. Opis projektu
Projekt został wykonany w ramach laboratorium dotyczącego nawigacji, współdzielenia stanu oraz obsługi formularzy w aplikacji Ionic React.

Aplikacja zawiera trzy zakładki:
- Ludzie – wyświetla listę osób i umożliwia oznaczanie ich jako obserwowanych.
- Obserwowani – wyświetla osoby oznaczone jako obserwowane.
- Rejestracja – zawiera wieloetapowy formularz z walidacją danych oraz podsumowaniem wysłanych informacji.
Dodatkowo aplikacja umożliwia przejście do strony szczegółów wybranej osoby oraz odświeżenie listy, podczas którego dodawana jest nowa osoba.
2. Wykorzystane technologie
- Ionic React
- React
- TypeScript
- React Router
- Zustand – współdzielenie stanu aplikacji
- React Hook Form – obsługa formularza i walidacja
- Swiper – podział formularza na kroki
3. Uruchomienie projektu
Wymagane jest zainstalowane środowisko Node.js oraz npm. Projekt należy uruchomić w terminalu, w katalogu głównym lab_06.

Instalacja zależności:
npm install
Uruchomienie aplikacji:
ionic serve
Po uruchomieniu aplikacja będzie dostępna pod adresem wyświetlonym w terminalu, zwykle:
http://localhost:8100
4. Funkcjonalności
4.1. Lista osób i wspólny stan
Lista osób jest przechowywana w stanie zarządzanym przez Zustand. Dzięki temu zakładki „Ludzie” i „Obserwowani” korzystają z tych samych danych.

Użytkownik może oznaczyć osobę jako obserwowaną lub usunąć ją z obserwowanych. Zmiana jest widoczna również po przejściu do drugiej zakładki.
4.2. Szczegóły osoby
Wybranie osoby z listy otwiera osobny widok szczegółów. Widok jest dostępny pod trasą:
/tab1/:id
Identyfikator z adresu pozwala odnaleźć odpowiednią osobę w stanie aplikacji. Powrót do listy jest możliwy za pomocą przycisku nawigacji wstecz.
4.3. Odświeżanie listy
Na liście osób zastosowano komponent IonRefresher. Przeciągnięcie listy w dół uruchamia odświeżanie. Po krótkim opóźnieniu do wspólnego stanu dodawana jest nowa osoba, a lista zostaje zaktualizowana.
4.4. Formularz rejestracji
Formularz znajduje się w zakładce „Rejestracja” i jest podzielony na trzy kroki:
1. Imię i nazwisko.
2. Hasło – wymagane jest co najmniej 8 znaków.
3. Numer telefonu i adres e-mail – pola są sprawdzane pod kątem poprawności wprowadzonych danych.
Do obsługi pól i walidacji wykorzystano React Hook Form. Kroki formularza są prezentowane za pomocą Swiper. Przejście do kolejnego kroku jest możliwe po spełnieniu wymaganych warunków walidacji.
4.5. Podsumowanie wysłanych danych
Po poprawnym wysłaniu formularza aplikacja wyświetla kartę z podsumowaniem wprowadzonych danych. Hasło nie jest prezentowane w postaci jawnej – zastępują je znaki maskujące.
5. Zrzuty ekranu

Podgląd zrzutów
- [01 – Lista osób](screenshots/ludzie.png)
- [02 – Obserwowani](screenshots/obserwowani.png)
- [03 – Szczegóły wybranej osoby](screenshots/szczegoly.png)
- [04 – Lista po odświeżeniu](screenshots/odswiezanie.png)
- [05 – Błąd pustych pól](screenshots/formularz_blad.png)
- [06 – Błąd walidacji hasła](screenshots/formularz_blad1.png)
- [07 – Błąd walidacji adresu e-mail](screenshots/formularz_blad2.png)
- [08 – Podsumowanie wysłanych danych](screenshots/wyslane_dane.png)
