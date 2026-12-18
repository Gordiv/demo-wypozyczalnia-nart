# U Górala — demo kalkulatora

**Demo na żywo:** https://gordiv.github.io/demo-wypozyczalnia-nart/

W katalogu projektu uruchom w PowerShell:

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd test          # testy cen i reguł (vitest)
npm.cmd run typecheck # kontrola typów
```

Otwórz adres Local z terminala. Zatrzymanie serwera — Ctrl+C. Projekt używa React, TypeScript i Vite. Polecenie `npm.cmd run build` tworzy statyczny katalog dist ze względnymi ścieżkami.

## Dane

- catalog.ts — dane firmy, nazwy, warianty i wykluczenia.
- rates.ts — ceny w zł za cały okres od 1 do 6 dni, według tabeli z briefu. Źródło podane w briefie — [oferta wypożyczalni](https://sprzetnarciarskiradom.pl/oferta/).
- quote.ts — jedno zestawienie do podsumowania i wiadomości.

Dodanie osoby tworzy domyślny zestaw. Duplikowanie zachowuje wszystkie ustawienia. Warianty osobnych butów wzajemnie się wykluczają. Przy pustej konfiguracji którejkolwiek osoby zapytanie pozostaje zablokowane. Powyżej 6 dni obowiązuje indywidualna wycena.

Niezależna propozycja wizualna. Brak zapisu danych po odświeżeniu, wysyłki, rezerwacji i płatności. Fonty dostarczane lokalnie przez Fontsource. Wszystkie 96 stawek sprawdzono ze stroną wypożyczalni (grudzień 2026) i pokryto testami w quote.test.ts.