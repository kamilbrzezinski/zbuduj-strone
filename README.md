# /zbuduj-strone

Skill dla agentów AI (Claude Code i innych obsługujących format Agent Skills), który prowadzi krok po kroku od pomysłu do gotowej strony internetowej:

1. wywiad w rundach, z wariantami odpowiedzi i rekomendacją przy każdym pytaniu;
2. kierunek wizualny wybierany wzrokiem na kartach stylu, a nie z opisu;
3. pierwsza wersja całej strony albo kilku sekcji, jedna albo 2–3 prototypy do porównania w przełączniku;
4. kontrola przed każdym pokazaniem: skrypt wykrywający AI-slop, zrzuty na telefonie i komputerze, krytyka;
5. dopracowanie w pętli, z zapisem decyzji w `BRIEF.md`.

Dla stron jednostronicowych i małych witryn do około 5 podstron. Domyślnie zwykły HTML i CSS; obsługuje też Next.js i Astro.

## Instalacja

Najprościej instalatorem [skills.sh](https://skills.sh) (działa z Claude Code, Codexem, Cursorem i innymi agentami obsługującymi Agent Skills):

```bash
npx skills add kamilbrzezinski/zbuduj-strone
```

Albo ręcznie, dla Claude Code (skill dostępny we wszystkich projektach):

```bash
git clone https://github.com/kamilbrzezinski/zbuduj-strone ~/.claude/skills/zbuduj-strone
```

Aktualizacja: ponów polecenie `npx skills add …` albo wykonaj `git pull` w folderze `~/.claude/skills/zbuduj-strone`.

Uruchom w Claude Code poleceniem `/zbuduj-strone` albo napisz, że chcesz zbudować stronę.

Wymagania: brak. Node (18+) jest potrzebny tylko do skryptu `scripts/sprawdz-slop.mjs`; bez niego agent sprawdza te same reguły ręcznie.

## Licencja i źródła

Skill jest udostępniony na licencji MIT ([LICENSE](LICENSE)). Część treści to przetłumaczone i zmienione fragmenty prac wymienionych niżej; podlegają one licencjom oryginałów. Szczegóły (które pliki, co przejęto, jakie zmiany) są w [NOTICE.md](NOTICE.md), pełne teksty licencji w [licenses/](licenses/).

Zasady są wyborem i połączeniem dobrych praktyk z:

- [Impeccable](https://github.com/pbakaus/impeccable) (Paul Bakaus, Apache-2.0) – minimum jakości, lista odruchów do odrzucenia, kalibracja wyglądów typowych dla AI, wybór koloru i pisma.
- [tasteskill](https://www.tasteskill.dev/docs) ([Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill), MIT) – zasady tekstu i oznaki tekstu pisanego przez model (angielskie listy zakazanych słów i fraz w `scripts/sprawdz-slop.mjs` pochodzą z jego `copy-tells.md`), kontrola w przeglądarce.
- [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) (Anthropic, Apache-2.0) – kierunek osadzony w temacie, plan projektu sprawdzany pod kątem domyślności, powściągliwość.
- [Prototype](https://github.com/emilkowalski/skills) (Emil Kowalski, MIT) – porównanie wersji w przełączniku; `assets/przelacznik.html` zawiera wygląd i zachowanie przełącznika z tego skilla wraz z jego licencją.
