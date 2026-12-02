<!-- Zawiera przetłumaczone i zmienione fragmenty: Impeccable (Paul Bakaus) i Frontend Design (Anthropic), Apache-2.0. Zmiany: Kamil Brzeziński, 2026. Szczegóły: NOTICE.md -->
# Kierunek wizualny

Opis słowny („nowocześnie, minimalistycznie”) zostawia modelowi wszystkie decyzje, a model wypełnia je domyślnie. Dlatego kierunek ustalasz w trzech krokach: słowne kierunki w rundzie preferencji, strony-wzory ze zrzutami, karty stylu, które użytkownik ocenia wzrokiem.

## Skąd brać kierunki

Kierunek wyprowadzaj z **świata tematu**: materiałów, miejsc, przedmiotów, druków i rytuałów, które odbiorca zna. Gabinet fizjoterapii to nie „czysty błękit medyczny”, tylko np. karta ćwiczeń, taśma kinezjologiczna, drewniana podłoga sali, plan tygodnia na tablicy. Szukaj:

- Jak ten temat wyglądałby jako przedmiot fizyczny (szyld, ulotka, opakowanie, zeszyt, bilet)?
- Jak wyglądał jego świat przed internetem?
- Jakie druki, oznaczenia i interfejsy odbiorca widzi na co dzień?

Wypisz w myślach 5–7 takich źródeł, odrzuć najbardziej oczywiste dla branży i zbuduj kierunki z pozostałych. Każdy kierunek to: nazwa, pierwszy ekran opisany jednym zdaniem, wrażenie, pismo, paleta, jedna rzecz charakterystyczna.

### Kalibracja: gdzie lądują wszystkie modele

Strony generowane przez AI skupiają się wokół kilku wyglądów, niezależnie od tematu:

1. Kremowe tło (około `#F4F1EA`), kontrastowy szeryf w nagłówkach, akcent terakotowy (około `#D97757`).
2. Prawie czarne tło z jednym neonowym akcentem (kwasowa zieleń, cynober) i poświatą.
3. Gazetowy układ: cienkie linie, zero zaokrągleń, kursywa w nagłówkach, drobne etykiety pismem maszynowym.
4. Zestaw SaaS: treść pocięta na identyczne zaokrąglone karty z tym samym miękkim cieniem, gradienty w tle, fioletowo-niebieskie akcenty.
5. Szablonowe ozdobniki: etykieta WERSALIKAMI nad każdym nagłówkiem, ciągi „A · B · C”, strzałka „→” po tekście każdego przycisku.

Każdy z nich jest w porządku, gdy użytkownik go chce. Gdy wybór jest wolny, a twój kierunek ląduje w jednym z nich, to znak, że wybrał nawyk: przerób go. Test: czy ktoś zgadłby ten wygląd z samej branży? Jeśli tak, szukaj dalej.

### Pisma

Pismo niesie charakter strony. Jedna rodzina albo dwie wyraźnie różne. Wybieraj krój jak przedmiot ze świata tematu.

- **Polskie znaki:** krój musi mieć pełny zestaw `latin-ext` (ą, ę, ł, ń, ó, ś, ź, ż) we wszystkich używanych grubościach. Sprawdź to przed pokazaniem kart: wpisz „Zażółć gęślą jaźń” w próbce.
- Kroje, po które modele sięgają odruchowo, a więc brzmią jak AI: Inter jako nagłówek, Roboto, Arial, Open Sans, Poppins, Montserrat, DM Sans, DM Serif, Space Grotesk, Space Mono, IBM Plex, Outfit, Plus Jakarta Sans, Instrument Sans, Fraunces, Playfair Display, Cormorant, Lora, Newsreader, Syne. Użyj któregoś tylko z powodu, którego nie spełni żaden inny krój; skojarzenie z branżą (książka – szeryf, technologia – mono) nie jest takim powodem.
- Źródła: Google Fonts i Fontsource (licencje otwarte), a także otwarte kroje odlewni jak Velvetyne czy Collletttivo (przed użyciem sprawdź, czy licencja pozwala na użycie komercyjne na stronie). Pliki zawsze lokalnie, zasady w [budowa.md](budowa.md#fonty).

### Kolor

Najpierw strategia, potem kolory:

- **Powściągliwa:** neutralne kolory zabarwione z palety plus jeden akcent.
- **Zdecydowana:** jeden nasycony kolor zajmuje 30–60% powierzchni.
- **Pełna paleta:** 3–4 kolory z nazwanymi rolami.
- **Zalana:** cała powierzchnia jest kolorem.

Strona sprzedażowa i portfolio mogą sięgać po odważniejsze strategie. Jasna czy ciemna: napisz jedno zdanie o sytuacji odbiorcy (kto, gdzie, przy jakim świetle) i niech ono rozstrzygnie. Neutralne kolory zabarwiaj odcieniem z palety; czysta czerń `#000` i biel `#fff` wyglądają na niezaprojektowane.

## Strony-wzory

Gdy użytkownik poda strony, które mu się podobają:

1. Otwórz każdą w przeglądarce (narzędzia: [kontrola.md](kontrola.md#zrzuty)) i zrób zrzut pierwszego ekranu oraz jednego fragmentu niżej, na szerokości komputera.
2. Nazwij konkretnie, co w nich jest: rodzaj pisma i jego skala, paleta, gęstość, układ pierwszego ekranu, zdjęcia, ruch.
3. Zapytaj, które z tych cech są tym, co się podoba, a które przypadkiem. Ludzie często mówią „podoba mi się ta strona”, a chodzi im o jedną rzecz, np. duże zdjęcie albo spokój.
4. Zapisz w briefie cechy do przejęcia i źródło. Przejmujesz cechy, nie wygląd: strona użytkownika nie może być kopią wzoru.

Strona, której nie da się otworzyć (logowanie, blokada botów), to pytanie do użytkownika o zrzut ekranu.

## Karty stylu

Jedna strona HTML (`podglad/karty-stylu.html`) z trzema kierunkami, każdy w pełnej szerokości, jeden pod drugim, z wyraźnym oddzieleniem. Każda karta pokazuje kierunek na **prawdziwej treści użytkownika**:

- nazwa kierunku i jedno zdanie, skąd się wziął (ze świata tematu);
- szkic pierwszego ekranu w małej skali: nagłówek strony, podtytuł, główny przycisk z prawdziwym tekstem, miejsce na obraz z opisem, co tam będzie. Szkic bez obramowania i bez tła innego niż tło kierunku: ramka wokół szkicu wygląda jak cecha projektu i użytkownik ocenia ją razem z kierunkiem. Jeśli szkic musi się odróżniać od reszty karty, dopisz nad nim „Szkic pierwszego ekranu”;
- para pism w akcji: nagłówek, akapit tekstu, drobny tekst, próbka „Zażółć gęślą jaźń”;
- paleta: 4–6 kolorów z nazwami i rolami (tło, tekst, akcent…);
- przycisk w stanie zwykłym i po najechaniu, link w tekście;
- jeden element charakterystyczny dla kierunku (np. sposób pokazania ceny, układ opinii).

Liczba i rozrzut kierunków:

- Użytkownik nie ma preferencji: trzy **odległe** kierunki (różne światy, różne strategie koloru, różne pisma).
- Użytkownik dał wzory albo opisał styl: trzy **warianty jednego** kierunku (różnią się np. pismem nagłówków, strategią koloru, gęstością).

Karty to też projekt: obowiązuje [standard.md](standard.md), polskie znaki, fonty lokalne. Zrób zrzut kart i przejrzyj go przed pokazaniem.

Po pokazaniu zapytaj: „Co Ci się podoba, a co nie, w każdej karcie?”. Pozwól łączyć elementy (pismo z jednej, kolor z drugiej); gdy połączenie się gryzie, powiedz to i zaproponuj, jak je uspójnić. Gdy żadna karta nie trafia, zapytaj, czego brakuje, i zrób nowy zestaw bez powtarzania odrzuconych kierunków. Wybór i odrzucenia zapisz w briefie.

## Plan projektu

Po wyborze karty zapisz w briefie plan projektu:

- **Paleta:** 4–6 kolorów z kodami i rolami.
- **Pisma:** kroje, grubości, role, skala rozmiarów (nagłówek główny, sekcji, tekst, drobny tekst).
- **Układ:** koncepcja w jednym zdaniu i szkic ASCII pierwszego ekranu; wyrównanie tekstu (lewe, środek), szerokość treści.
- **Zapamiętywalna rzecz:** jeden element, który odbiorca opisze godzinę po wizycie. Na niego wydajesz odwagę; reszta strony jest spokojna i zdyscyplinowana.
- **Zasady:** 2–4 zdania o tym, co czyni tę stronę jej własną.

Potem sprawdź plan: czy jakaś jego część wygląda jak to, co zrobiłbyś dla każdej podobnej strony? Wyobraź sobie podobną prośbę od innej osoby z tej samej branży; jeśli dochodzisz do tego samego miejsca, przerób tę część i zapisz w briefie, co zmieniłeś i dlaczego.
