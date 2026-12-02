# /zbuduj-strone

Skill dla agentów AI (Claude Code i innych obsługujących format Agent Skills), który prowadzi krok po kroku od pomysłu do gotowej strony internetowej:

1. wywiad w rundach, z wariantami odpowiedzi i rekomendacją przy każdym pytaniu;
2. kierunek wizualny wybierany wzrokiem na kartach stylu, a nie z opisu;
3. pierwsza wersja całej strony albo kilku sekcji, jedna albo 2–3 prototypy do porównania w przełączniku;
4. kontrola przed każdym pokazaniem: skrypt wykrywający AI-slop, zrzuty na telefonie i komputerze, krytyka;
5. dopracowanie w pętli, z zapisem decyzji w `BRIEF.md`.

Dla stron jednostronicowych i małych witryn do około 5 podstron. Domyślnie zwykły HTML i CSS; obsługuje też Next.js i Astro.

## Instalacja

### Claude Code: jako plugin (zalecane)

W Claude Code wklej:

```
/plugin marketplace add kamilbrzezinski/zbuduj-strone
/plugin install zbuduj-strone@kamilbrzezinski
```

Aktualizacje: menu `/plugin`, zakładka z marketplace'ami, albo `/plugin marketplace update kamilbrzezinski`.

### Claude Code, Codex, Cursor i inne agenty: instalator skills.sh

W terminalu (potrzebny Node):

```bash
npx skills add kamilbrzezinski/zbuduj-strone
```

Aktualizacja: `npx skills update`.

## Użycie

Napisz agentowi, że chcesz zbudować stronę, np. „Zbuduj stronę zapisu na mój warsztat ceramiki”. Możesz też wywołać skill wprost: `/zbuduj-strone` (po instalacji jako plugin polecenie ma postać `/zbuduj-strone:zbuduj-strone`).

Wymagania: brak. Node (18+) przydaje się do skryptu `sprawdz-slop.mjs` i do zrzutów ekranu; bez niego agent sprawdza te same reguły ręcznie i prosi Cię o zrzut.

## Budowa repozytorium

```
.claude-plugin/          plugin i marketplace dla Claude Code
skills/zbuduj-strone/    skill: SKILL.md, references/, assets/, scripts/, licencje
```

## Licencja i źródła

Skill jest udostępniony na licencji MIT ([LICENSE](LICENSE)). Część treści to przetłumaczone i zmienione fragmenty prac wymienionych niżej; podlegają one licencjom oryginałów. Szczegóły (które pliki, co przejęto, jakie zmiany) są w [NOTICE.md](skills/zbuduj-strone/NOTICE.md), pełne teksty licencji w [licenses/](skills/zbuduj-strone/licenses/). Licencja i atrybucje leżą w folderze skilla, więc trafiają do każdej instalacji.

Zasady są wyborem i połączeniem dobrych praktyk z:

- [Impeccable](https://github.com/pbakaus/impeccable) (Paul Bakaus, Apache-2.0) – minimum jakości, lista odruchów do odrzucenia, kalibracja wyglądów typowych dla AI, wybór koloru i pisma.
- [tasteskill](https://www.tasteskill.dev/docs) ([Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill), MIT) – zasady tekstu i oznaki tekstu pisanego przez model (angielskie listy zakazanych słów i fraz w `skills/zbuduj-strone/scripts/sprawdz-slop.mjs` pochodzą z jego `copy-tells.md`), kontrola w przeglądarce.
- [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) (Anthropic, Apache-2.0) – kierunek osadzony w temacie, plan projektu sprawdzany pod kątem domyślności, powściągliwość.
- [Prototype](https://github.com/emilkowalski/skills) (Emil Kowalski, MIT) – porównanie wersji w przełączniku; `skills/zbuduj-strone/assets/przelacznik.html` zawiera wygląd i zachowanie przełącznika z tego skilla wraz z jego licencją.
