<!-- Zawiera przetłumaczone i zmienione fragmenty: Frontend Design (Anthropic) i Impeccable (Paul Bakaus), Apache-2.0. Zmiany: Kamil Brzeziński, 2026. Szczegóły: NOTICE.md -->
# Standard projektowy

Preferencje użytkownika z briefu wygrywają z każdą zasadą poniżej. Każdy antywzorzec jest dopuszczalny, gdy służy konkretnej funkcji, którą umiesz nazwać jednym zdaniem; „bo ładnie wygląda” nią nie jest. Gdy reguła jest wolna, a sięgasz po antywzorzec, to znak, że decyduje nawyk: przerób element, zamiast go łagodzić.

## Zasada naczelna

**Test podmiany nazwy:** czy po podmianie nazwy i treści ta strona pasowałaby równie dobrze do przypadkowej firmy z tej branży? Jeśli tak, nie jest skończona. Konkret z briefu (prawdziwa oferta, zdjęcie, liczba, miejsce, słowa klientów) musi nieść pierwszy ekran i każdą sekcję.

**Odwaga w jednym miejscu.** Zapamiętywalna rzecz z planu projektu dostaje pełne zaangażowanie; wszystko wokół jest spokojne i zdyscyplinowane. Przed oddaniem zdejmij jedną ozdobę.

## Pierwszy ekran

Pokazuje najbardziej charakterystyczną rzecz ze świata tematu w formie, która mu służy: prawdziwy produkt w działaniu, realizację, miejsce, ofertę z ceną, osobę. W 5 sekund odwiedzający wie, co to jest, dla kogo i co zrobić dalej. Ma jeden twardy fakt (cena, data, miejsce, liczba) i jedno główne działanie (najwyżej dwa przyciski).

## Typografia

Zasady:

- Wyraźna skala: duży kontrast między nagłówkiem głównym, nagłówkami sekcji i tekstem; widoczne kroki grubości.
- Długość wiersza tekstu 60–75 znaków (`max-width: 65ch` mniej więcej); szeryfowy tekst trochę większa interlinia niż bezszeryfowy.
- Nagłówek główny najwyżej około `6rem`; światło (letter-spacing) w nagłówkach od `-0.01em` do `-0.03em`, nie ciaśniej niż `-0.04em`.
- Nagłówki z `text-wrap: balance`, akapity z `text-wrap: pretty`.
- Typografia nagłówka może być elementem projektu (skala, układ, krój), a nie tylko nośnikiem treści.
- Polskie znaki w każdej użytej grubości; wiszące spójniki („w”, „i”, „z”) na końcu wiersza w nagłówkach przenieś twardą spacją (`&nbsp;`).

Antywzorce:

- Domyślny krój (Inter, Roboto, Arial, systemowy) jako jedyne pismo strony z ambicją. → Krój wybrany ze świata tematu ([kierunek.md](kierunek.md#pisma)).
- Wszystko w jednej grubości. → Co najmniej dwa wyraźne kroki grubości.
- Nagłówek z gradientem na tekście. → Akcent przez rozmiar albo grubość.
- Jedno słowo nagłówka wyróżnione kursywą lub kolorem. → Cały nagłówek mówi sam.
- Tekst wyśrodkowany w każdej sekcji. → Wyrównanie do lewej jako domyślne; środek tylko tam, gdzie treść jest krótka i symetryczna.
- Etykiety WERSALIKAMI z rozstrzelonym światłem nad nagłówkami („NASZE USŁUGI”). → Usuń; nagłówek niesie się sam.
- Pismo maszynowe (mono) jako kostium „technicznego” wyglądu. → Mono tylko dla kodu, danych i pomiarów.

## Kolor

Zasady:

- Strategia koloru wybrana świadomie ([kierunek.md](kierunek.md#kolor)); kolor działa w skali strony (całe pola i sekcje), a nie jako rozsypane drobne akcenty.
- Neutralne zabarwione odcieniem z palety.
- Kontrast tekstu co najmniej 4,5:1, dużego tekstu 3:1. Drugorzędny tekst na kolorowym tle barwiony z tego tła, nie szary.

Antywzorce:

- Fioletowo-niebieskie gradienty. → Płaskie pola koloru z palety.
- Neon na czarnym tle bez powodu w temacie. → Jasność i kolor z sytuacji odbiorcy.
- Czysta czerń `#000` i czysta biel `#fff`. → Zabarwione odpowiedniki.
- Więcej niż jeden kolor akcentu w strategii powściągliwej. → Jeden akcent, reszta z neutralnych.
- Kremowe tło z terakotą, prawie czarne tło z neonem: patrz kalibracja w [kierunek.md](kierunek.md#kalibracja-gdzie-lądują-wszystkie-modele).

## Układ

Zasady:

- Każda sekcja odpowiada na jedno pytanie odbiorcy i ma własny główny element.
- Różny rytm: sekcja gęsta, potem spokojna; zmiana skali, obrazu i układu między sąsiednimi sekcjami, w jednym systemie odstępów.
- Więcej przestrzeni nad nagłówkiem niż pod nim; ciasne grupy, wyraźne odstępy między nimi.
- Równe lewe i prawe krawędzie treści; jedna siatka.
- Strona kończy się mocnym zamknięciem (główne działanie albo konkretna informacja), a nie przypadkową sekcją.

Antywzorce:

- Siatka 3 identycznych kart (ikona + nagłówek + tekst) jako struktura strony. → Forma dopasowana do treści: lista, tabela, jeden duży element z dwoma mniejszymi, tekst z obrazem.
- Każda sekcja w tym samym rytmie: nagłówek, podtytuł, karty. → Plan sekcji z różnym głównym elementem ([budowa.md](budowa.md#kolejność-budowy)).
- Zaokrąglona karta z cieniem jako domyślny pojemnik; karty w kartach. → Treść bez pojemnika, oddzielona przestrzenią; jeśli pojemnik, to jeden sposób wyniesienia (ramka albo cień), zaokrąglenie 12–16 px.
- „Pigułki” i odznaki nad nagłówkami („✨ Nowość”). → Usuń; pigułka tylko dla małych kontrolek (np. filtr).
- Numeracja 01 / 02 / 03, gdy treść nie jest sekwencją. → Numery tylko dla prawdziwych kroków albo osi czasu.
- Pasek statystyk (duża liczba, mała etykieta) bez źródła. → Liczba z briefu w zdaniu, które ją wyjaśnia.
- Kolorowy pasek z lewej strony karty lub cytatu (grubszy niż 1 px). → Wyróżnienie przez układ albo tło.

## Ozdobniki i obrazy

Zasady:

- Każdy obraz pokazuje temat (produkt, miejsce, ludzi, efekt pracy). Jedno decydujące zdjęcie jest lepsze niż pięć przeciętnych.
- Ikony z jednej biblioteki, w jednej grubości linii, tylko tam, gdzie pomagają szybciej odnaleźć informację.
- Tło to powierzchnia; faktura tylko ze świata tematu.

Antywzorce:

- Emoji jako ikony lub punktory. → Ikona z biblioteki albo nic.
- Ikona przy każdym punkcie listy. → Ikony tylko tam, gdzie niosą informację.
- Rozmyte plamy koloru, siatki i kropki w tle. → Płaskie tło albo faktura z tematu.
- Szkło i rozmycie (glassmorphism) jako dekoracja. → Pełne tło.
- Rysowane przez model ilustracje, ludziki, szkice SVG. → Prawdziwy obraz, opisane miejsce na zdjęcie albo typografia.
- Strzałka „→” doklejona do tekstu każdego przycisku i linku. → Czasownik w przycisku mówi wystarczająco.
- Twarde przesunięte cienie (`4px 4px 0`) poza świadomie neobrutalistycznym kierunkiem.

## Ruch

Zasady:

- Jeden zaplanowany moment: wejście pierwszego ekranu albo jedno odsłonięcie, które pokazuje sens strony.
- Ruch w odpowiedzi na działanie użytkownika (najechanie, kliknięcie, rozwinięcie) jest mile widziany, gdy pokazuje, co się zmieniło. Szybki (150–250 ms), z wygaszeniem `ease-out`.
- Treść widoczna domyślnie; animacja tylko ją dopracowuje (strona bez JavaScriptu nie może być pusta).
- `@media (prefers-reduced-motion: reduce)` wyłącza lub upraszcza każdą animację.
- Animuj `transform` i `opacity`; rozmycie, `clip-path` i maski tylko gdy pozostają płynne.

Antywzorce:

- Każda sekcja „wjeżdża” przy przewijaniu tym samym efektem. → Jeden moment na stronę.
- Animacje bez obsługi ograniczonego ruchu.
- Karuzele i zakładki przełączane automatycznie.

## Elementy przeglądarki

Rzeczy, których nie rysujesz, i tak należą do projektu, a modele zapominają o nich najczęściej: kolor zaznaczenia tekstu (`::selection`), widoczny fokus (`:focus-visible`) w kolorze z palety, podkreślenie linków (`text-underline-offset`), kolor kursora w polach (`caret-color`), `accent-color` dla pól wyboru, `theme-color` w nagłówku strony. Ustaw je z palety.

## Minimum jakości

- Wersja na telefon zaprojektowana, a nie ściśnięta: od 360 px szerokości, bez poziomego przewijania, przyciski co najmniej 44 px wysokości.
- Stany: najechanie, fokus, wciśnięcie, wyłączony; w formularzu błąd i potwierdzenie z napisanym tekstem.
- Semantyka: jeden `h1`, nagłówki po kolei, `nav`, `main`, `footer`, etykiety pól, `alt` dla obrazów niosących treść.
- Bez treści zastępczej na stronie: żadnego „lorem ipsum”, „[Nazwa firmy]”, `TODO`. Brakujący fakt to widoczny, opisany znacznik uzgodniony z użytkownikiem.
- Kod: proste selektory, które się nie wykluczają (uważaj na odstępy między sekcjami ustawiane w dwóch miejscach).
