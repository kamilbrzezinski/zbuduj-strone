<!-- Sekcja „Prototypy” zawiera przetłumaczone i zmienione zasady ze skilla Prototype (Emil Kowalski, MIT). Szczegóły: NOTICE.md -->
# Budowa

## Decyzje przed budową

Zadaj w jednym klikanym zestawie tylko te pytania, na które brief jeszcze nie odpowiada:

1. **Zakres.**
   - „Kilka pierwszych sekcji” – nawigacja, pierwszy ekran i 1–2 sekcje najbardziej charakterystyczne dla tej strony (np. cennik przy ofercie, galeria przy portfolio, program przy wydarzeniu). W opisie opcji nazwij, które sekcje wybrałeś i dlaczego: to tam najczęściej wychodzi, czy kierunek uniesie trudniejszą treść.
   - „Cała strona” – wszystkie uzgodnione sekcje i podstrony.
   Rekomenduj kilka sekcji przy nowym kierunku wizualnym, całą stronę, gdy wygląd jest przesądzony (np. istniejąca marka).
2. **Liczba wersji.**
   - „Jedna wersja” – szybciej; rekomenduj, gdy wywiad był długi, a kierunek jasny.
   - „2–3 prototypy do porównania” – rekomenduj, gdy otwarte zostało pytanie o układ lub kolejność treści.
   Przy kilku wersjach pełnej strony uprzedź prostymi słowami, że to kilka razy więcej czasu i zużycia limitu subskrypcji AI, i zaproponuj prototypy kilku sekcji, a potem rozbudowę zwycięzcy. Jeśli użytkownik potwierdzi pełne wersje, zrób je.
3. **Technologia** – jeśli nie padła w wywiadzie (niżej).
4. **Tekst** – jeśli status treści jest otwarty: czy przygotować propozycję brakujących tekstów.

Przed pytaniami pokaż listę roboczych założeń dla obszarów bez odpowiedzi (np. „Ton: osobisty, na Ty – wynika z Twoich odpowiedzi”), żeby użytkownik mógł je poprawić jednym zdaniem. Zapisz wszystko w briefie.

## Technologia

W istniejącym projekcie używasz jego technologii i konwencji bez pytania. W nowym zadaj klikane pytanie z opcjami:

- **Zwykły HTML, CSS i odrobina JavaScript** – bez instalowania czegokolwiek, najprostszy podgląd i hosting. Domyślna rekomendacja.
- **Next.js** – rekomenduj, gdy strona ma się kiedyś rozrosnąć w aplikację albo użytkownik już pracuje w Next.js.
- **Astro** – rekomenduj przy wielu podobnych podstronach (np. realizacje w portfolio, wpisy) z treścią w plikach.
- **Zdecyduj za mnie.**

Hosting: rekomenduj Vercel, który obsługuje wszystkie trzy opcje (statyczny HTML też). Publikacja tylko na wyraźną prośbę.

Układ nowego statycznego projektu:

```
index.html          (i ewentualne podstrony)
css/style.css
js/main.js          (tylko gdy potrzebny)
fonts/              (pliki woff2)
img/
BRIEF.md
podglad/            (karty stylu, prototypy, przełącznik; nie trafia na produkcję)
```

W Next.js i Astro prototypy żyją pod osobną trasą (np. `/podglad`), której nic z właściwej strony nie importuje.

## Fonty

Fonty zawsze serwowane z własnej domeny, nigdy z serwerów Google (`fonts.googleapis.com` przesyła adres IP odwiedzającego do Google, co w UE bywa uznawane za naruszenie RODO; plik lokalny ładuje się też szybciej).

- **Zwykły HTML:** pobierz pliki woff2 z Fontsource. Arkusz `https://cdn.jsdelivr.net/npm/@fontsource/<id>/<grubość>.css` (np. `.../@fontsource/<id>/400.css`) zawiera gotowe reguły `@font-face` z `unicode-range` i adresami plików. Adresy plików są w nim względne (`./files/<id>-latin-ext-400-normal.woff2`), czyli pełny adres to `https://cdn.jsdelivr.net/npm/@fontsource/<id>/files/…`. Pobierz pliki dla zestawów `latin` i `latin-ext` (polskie znaki są w `latin-ext`), zapisz w `fonts/` i przepisz tylko te dwie reguły z lokalnymi ścieżkami. Dodaj `font-display: swap` i `<link rel="preload">` dla pisma nagłówka.
- **Next.js:** `next/font/google` z `subsets: ['latin', 'latin-ext']` – pobiera pliki przy budowaniu i serwuje je z domeny strony, więc wymaganie jest spełnione. Kroje spoza Google przez `next/font/local`.
- **Astro:** pakiety `@fontsource/<id>` (importowane w układzie strony) albo pliki lokalne jak w zwykłym HTML.

## Zdjęcia

Najlepsze są prawdziwe zdjęcia użytkownika. Gdy ich nie ma, rekomenduj w tej kolejności:

1. **Projekt bez zdjęć**, oparty na typografii, kolorze i prawdziwych elementach: zrzut ekranu produktu, fragment programu, cennik, mapa dojazdu, cytat z opinii. Rekomenduj, gdy temat na to pozwala.
2. **Opisane miejsca na zdjęcia**: pole w docelowych proporcjach, w kolorze z palety, z krótkim opisem, co ma tam być („Zdjęcie: Ty przy pracy z klientem, światło dzienne, kadr poziomy”). Do briefu i na koniec pracy: lista zdjęć do zrobienia.
3. **Bank zdjęć** (Unsplash, Pexels) tylko za zgodą użytkownika, z autorem i źródłem zapisanym w briefie, oznaczone jako tymczasowe. Zdjęcie ma pokazywać temat, nie nastrój.

Ikon i ilustracji ozdobnych nie rysujesz sam (rysowane przez model ludziki, sceny i szkice SVG wyglądają amatorsko). Ikony tylko z jednej spójnej biblioteki (np. Lucide, Phosphor) i tylko tam, gdzie pomagają odnaleźć informację. Proste kształty geometryczne, wykresy z prawdziwych danych i diagramy wolno rysować w SVG.

## Kolejność budowy

1. **Najpierw tekst.** Napisz albo zredaguj całą treść uzgodnionego zakresu według [tekst.md](tekst.md), zanim powstanie układ. Projekt dopasowuje się do treści, nie odwrotnie.
2. **Plan sekcji.** Dla każdej sekcji jedna linijka: na jakie pytanie odbiorcy odpowiada, jaki ma główny element (obraz, lista, cena, cytat) i czym różni się jej układ od sąsiednich.
3. **Fundament:** zmienne CSS z planu projektu (kolory, pisma, skala, odstępy), fonty lokalne, style elementów przeglądarki (zaznaczenie tekstu, fokus, linki), wersja na telefon od początku.
4. **Pierwszy ekran**, potem kolejne sekcje. Zapamiętywalna rzecz z planu projektu powstaje w pełni, nie jako szkic.
5. **Ruch** na końcu: jeden zaplanowany moment, obsługa ograniczonego ruchu.

Przez cały czas obowiązuje [standard.md](standard.md).

## Prototypy

Liczba: 2–3. Trzy, gdy są trzy naprawdę różne odpowiedzi; dwie, gdy trzecia byłaby odcieniem jednej z nich.

1. **Nazwij osie przed budową.** Każda wersja ma nazwę opisującą kierunek („Najpierw cena”, „Historia klienta”, „Gęsty katalog”), nigdy „Wersja A”, i oś różnicy: kompozycja pierwszego ekranu, kolejność argumentów, gęstość treści, rola obrazu. Wszystkie wersje dzielą kierunek wizualny z wybranej karty stylu, cel, prawdziwą treść i uzgodniony zakres. Inny styl tylko wtedy, gdy użytkownik pominął karty. Dwie wersje różniące się tylko kolorem albo tekstem to jedna wersja: zastąp jedną z nich prawdziwą alternatywą.
2. **Pokaż osie do akceptacji** w formacie rundy (nazwa, pierwszy ekran w jednym zdaniu, jaką decyzję ta wersja pomoże podjąć). Buduj po akceptacji, poprawkach albo „zdecyduj za mnie”.
3. **Zbuduj każdą wersję w pełni**: działające linki i formularze, prawdziwa treść, ten sam poziom wykonania. Wersja zrobiona byle jak przegrywa wykonaniem i niczego nie mówi o swoim kierunku.
4. **Przełącznik.** Statyczny HTML: skopiuj [../assets/przelacznik.html](../assets/przelacznik.html) do `podglad/index.html`, a wersje zapisz jako osobne pliki w `podglad/`. W tablicy `WERSJE` w przełączniku wpisz nazwy i pliki; nic poza tym nie zmieniaj (wygląd przełącznika to stała część narzędzia, nie element projektu). Next.js lub Astro: trasa `/podglad` z tym samym znacznikiem, stylami i zachowaniem przełącznika (klawisze 1–N i strzałki, `?v=N` w adresie, natychmiastowe przełączanie).
5. **Uruchom wspólny lokalny serwer** w katalogu strony, nie w `podglad/` (wersje korzystają z `fonts/` i `img/` strony; np. `python3 -m http.server 8123`), i podaj użytkownikowi jeden adres (`http://127.0.0.1:8123/podglad/`) oraz klawisze: 1–N i strzałki zmieniają wersję, R odtwarza animację wejścia.
6. **Przedstaw wersje uczciwie**: tabela z nazwą, osią, kiedy ta wersja wygrywa i ile kosztuje (np. „najmniej zapada w pamięć”, „wymaga dobrych zdjęć”). Bez wskazywania faworyta; jeśli użytkownik zapyta, odpowiedz z uzasadnieniem opartym na celu strony i odbiorcy.
7. **Po wyborze** przenieś zwycięską wersję na docelową stronę, rozbuduj do pełnego zakresu i usuń `podglad/` z prototypami, chyba że użytkownik chce go zachować. Użytkownik może też poprosić o kolejną rundę wokół jednej wersji albo o połączenie elementów kilku: zaproponuj, jak je połączyć w spójną stronę.
