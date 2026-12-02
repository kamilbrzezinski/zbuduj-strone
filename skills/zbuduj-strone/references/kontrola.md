# Kontrola jakości

Każdą wersję sprawdzasz, zanim zobaczy ją użytkownik. Kolejność: skrypt, zrzuty, krytyka, poprawki, jeszcze jeden rzut oka. Poprawki zbieraj w paczki: popraw wszystko, co pokazał jeden przegląd, zanim zrobisz kolejne zrzuty. Najwyżej dwie rundy przeglądu na jedną wersję; potem pokaż ją z listą tego, co zostało.

## Skrypt

```bash
node <katalog-skilla>/scripts/sprawdz-slop.mjs <katalog-strony>
```

`<katalog-skilla>` to folder, w którym leży ten skill (z plikiem `SKILL.md`). Skrypt nie wymaga instalacji niczego poza Node. Przegląda pliki HTML, CSS, JS, JSX, TSX, Astro, Vue, Svelte i Markdown (pomija `node_modules`, `.next`, `dist`, `out`, `.git`) i zgłasza:

- **BŁĄD** – do poprawienia przed pokazaniem: fonty z serwerów Google, emoji w treści, tekst zastępczy, gradient na tekście, animacje bez obsługi ograniczonego ruchu, puste przyciski („Dowiedz się więcej”), gotowe frazy AI.
- **UWAGA** – do poprawienia albo uzasadnienia: fioletowo-niebieskie gradienty, domyślne fonty, etykiety wersalikami, pigułki, numeracja 01/02, szkło, rozmyte plamy, czysta czerń i biel, zestaw kart z cieniem, powtarzalne bloki kart, strzałki w przyciskach, efekty przy przewijaniu, puste słowa, wykrzykniki.

Przy każdym zgłoszeniu jest plik, numer linii, fragment i wskazówka. Gdy element jest świadomą decyzją (np. etykiety wersalikami w kierunku wybranym przez użytkownika), dopisz w tej linii komentarz z `slop-ok` i powodem, np. `/* slop-ok: brief – szyld w stylu dworcowym */`. Skrypt pominie tę linię. Nie używaj tego, żeby uciszyć skrypt bez decyzji.

`--json` daje wynik do dalszej obróbki. Kod wyjścia 1 oznacza co najmniej jeden BŁĄD.

Bez Node: sprawdź te same reguły ręcznie, przeszukując pliki według listy z [standard.md](standard.md) i [tekst.md](tekst.md).

Skrypt widzi tylko kod. Nie oceni, czy układ jest monotonny, a zdjęcie przypadkowe. Do tego służą zrzuty.

## Zrzuty

Uruchom lokalny serwer w katalogu strony (np. `python3 -m http.server 8123` albo `npx serve .`) i zrób zrzuty w szerokości **390 px** (telefon) i **1440 px** (komputer): pierwszy ekran i cała strona. Zawsze przez serwer, także przy podglądzie dla użytkownika: strona otwarta jako plik (`file://`) nie wczyta fontów oznaczonych `preload` i pokaże inne pismo, niż będzie na stronie. Narzędzie do zrzutów wybierz w tej kolejności:

1. Narzędzie przeglądarki dostępne w sesji: wbudowana przeglądarka aplikacji, Claude in Chrome, Playwright MCP lub podobne.
2. Playwright przez `npx`, po zgodzie użytkownika, bo pobiera przeglądarkę: `npx playwright install chromium`, potem np. `npx playwright screenshot --viewport-size=390,844 --full-page --wait-for-timeout=1500 <adres> telefon.png`.
3. Gdy `npx playwright` zawodzi (inna wersja przeglądarki, błąd uprawnień w `~/.npm`): sprawdź, czy przeglądarka Playwrighta jest już na dysku (`~/Library/Caches/ms-playwright` na macOS, `~/.cache/ms-playwright` na Linuksie). Jeśli tak, zainstaluj w katalogu tymczasowym sam `playwright-core` i uruchom krótki skrypt z `chromium.launch({ executablePath: <ścieżka do chrome-headless-shell> })`. Przy błędzie uprawnień w `~/.npm` ustaw `npm_config_cache` na katalog tymczasowy.
4. Prośba do użytkownika o zrzut ekranu z jego przeglądarki.

Sandbox agenta (np. w Claude Code) bywa przyczyną błędów, które wyglądają jak usterki narzędzi: blokuje zapis poza bieżącym folderem, uruchamianie przeglądarki („Permission denied”, „bootstrap_check_in”) i otwieranie plików poleceniem `open`. Gdy strona powstaje poza bieżącym folderem albo przeglądarka nie startuje, powiedz to użytkownikowi prostymi słowami i zaproponuj uruchomienie danego kroku poza sandboksem albo polecenie do wklejenia u siebie.

Zrzut jest dowodem tylko wtedy, gdy pokazuje to, co twierdzi: przed zrzutem wyłącz lub przeczekaj animacje wejścia (element ukryty przez animację wygląda jak brakujący), rób zrzuty całej strony od góry i otwórz każdy plik, żeby sprawdzić, czy nie jest pusty albo niedoładowany.

## Krytyka

Patrz na zrzuty jak recenzent, który tej strony nie budował:

1. **Test podmiany nazwy** z [standard.md](standard.md#zasada-naczelna). Co na pierwszym ekranie należy tylko do tej strony?
2. **Test 5 sekund:** czy z pierwszego ekranu wiadomo, co to jest, dla kogo i co zrobić?
3. **Test pamięci:** co odwiedzający opisze godzinę później? Czy to zapamiętywalna rzecz z planu projektu?
4. **Antywzorce:** przejdź listę z [standard.md](standard.md) na zrzutach, sekcja po sekcji. Zwróć uwagę na rytm: czy trzy kolejne sekcje mają ten sam układ?
5. **Tekst:** przeczytaj nagłówki i przyciski z rzędu. Czy niosą informację bez reszty strony?
6. **Telefon:** czytelność, kolejność treści, nic nie wychodzi poza ekran, przyciski łatwo trafić palcem.
7. **Zgodność z briefem:** wszystko z uzgodnionego zakresu jest na stronie; nic z „Odrzuconych pomysłów” nie wróciło.

Popraw, co znalazłeś, i zrób jeden rzut oka na poprawione miejsca.

## Pętla dopracowania

Po każdym podglądzie:

1. Pokaż adres podglądu (przy prototypach adres przełącznika i klawisze) i w 2–3 zdaniach, co zrobiłeś i co jest tymczasowe.
2. Zadaj 2–3 klikane pytania, np.:
   - „Co zachować?” – opcje z nazwanymi elementami tej wersji (pierwszy ekran, paleta, układ cennika…), wielokrotny wybór.
   - „Co zmienić najpierw?” – opcje z konkretnymi kandydatami, które sam zauważyłeś („za ciasno na telefonie”, „nagłówek za mały”, „za mało kontrastu w sekcji opinii”).
   - „Co dalej?” – poprawki w tym zakresie / rozbudowa do całej strony / nowa runda prototypów.
3. Pomóż nazwać wrażenie: gdy użytkownik pisze „coś mi nie gra”, zaproponuj 3–4 możliwe przyczyny do wyboru (za gęsto, za pusto, za ciemno, pismo za poważne…).
4. Zapisz uwagi w „Decyzjach z podglądów” w briefie, a odrzucone rozwiązania w „Odrzuconych pomysłach”.
5. Uwaga dotycząca całego charakteru strony („to w ogóle nie ja”) to powrót do kart stylu z nowym zestawem kierunków, a nie poprawki kosmetyczne.

## Przed oddaniem

- Telefon i komputer: wszystkie uzgodnione strony i sekcje, nawigacja, linki, formularz (prawdziwe wysłanie w trybie testowym albo wskazanie, czego brakuje do podłączenia).
- Klawiatura: przejdź główną ścieżkę tabulatorem; fokus widoczny na każdym elemencie.
- Kontrast tekstu, teksty alternatywne obrazów, nazwy przycisków i pól.
- Nagłówek strony: `<title>`, `<meta name="description">`, `lang`, obraz do udostępniania (Open Graph, 1200×630) z prawdziwą treścią strony, favicon, `theme-color`.
- Konsola przeglądarki bez błędów; skrypt bez BŁĘDÓW.
- Przy formularzu, analityce lub osadzonych treściach z innych serwisów: przypomnij o polityce prywatności i ewentualnej zgodzie na cookies. Możesz przygotować szkic polityki, oznaczony jako wymagający sprawdzenia; nie przedstawiaj go jako gotowego prawnie.
- Podsumowanie dla użytkownika: jak otworzyć stronę, lista tymczasowych elementów (zdjęcia do zrobienia, teksty do potwierdzenia), otwarte sprawy z briefu, propozycja publikacji w jednym zdaniu. Gdy czegoś nie udało się sprawdzić, powiedz co i dlaczego.
