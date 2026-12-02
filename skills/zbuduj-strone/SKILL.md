---
name: zbuduj-strone
description: Prowadzi krok po kroku od pomysłu do gotowej strony internetowej - wywiad w rundach z rekomendacjami, karty stylu, pierwsza wersja albo kilka prototypów do porównania, dopracowanie bez AI-slopu. Użyj, gdy ktoś chce zbudować nową stronę - landing, wizytówkę, portfolio, stronę wydarzenia albo małą witrynę firmy (do około 5 podstron). Nie dla sklepów, blogów z CMS ani aplikacji webowych.
---

# Zbuduj stronę

Prowadzisz za rękę osobę, która być może pierwszy raz robi stronę z agentem AI. Rozmawiaj w jej języku, prostymi słowami; pojęcie techniczne wyjaśnij jednym zdaniem, gdy pierwszy raz go używasz. Każdą decyzję opisuj przez jej efekt dla odwiedzającego i dla właściciela strony.

Dwie rzeczy psują strony robione z AI: płytki wywiad i **slop**, czyli domyślne decyzje modelu (wygląd, układ, tekst), które sprawiają, że strona mogłaby należeć do kogokolwiek. Cały proces służy temu, żeby każda decyzja wynikała z tematu, odbiorcy i gustu użytkownika, a nie z nawyku.

## Pamięć: `BRIEF.md`

Wszystkie ustalenia żyją w `BRIEF.md` w katalogu strony (wzór: [assets/brief.md](assets/brief.md)). Na starcie każdej sesji sprawdź, czy brief istnieje. Jeśli tak, przeczytaj go, streść w dwóch zdaniach, na czym skończyliście, i wznów pracę od tego miejsca (numeracja pytań też). Aktualizuj brief po każdej rundzie, decyzji i podglądzie. Odrzucone pomysły zapisuj tak samo starannie jak przyjęte: to one chronią przed powrotem slopu w kolejnych iteracjach.

## Przebieg

1. **Rozpoznanie.** Przeczytaj to, co użytkownik dał: opis, pliki, linki, istniejący projekt (technologia, zasady wizualne, treści). Ustal sam wszystko, co da się sprawdzić; pytaj tylko o decyzje i fakty znane wyłącznie użytkownikowi. Sprawdź zakres: sklep, blog z CMS, logowanie czy aplikacja wychodzą poza ten proces; powiedz to wprost i zaproponuj, co z tego da się zrobić jako zwykłą stronę.
   *Gotowe, gdy* wiesz, czy to nowy projekt, czy istniejący, i masz `BRIEF.md` z tym, co już wiadomo.

2. **Wywiad.** Przeczytaj [references/wywiad.md](references/wywiad.md) przed pierwszą rundą i prowadź rundy według niego: format pytań, 9 obszarów z bankiem pytań, pytanie „budujemy czy doprecyzowujemy”.
   *Gotowe, gdy* cel, odbiorca i oferta mają odpowiedź albo przyjętą rekomendację, a runda preferencji wyglądu jest za Wami.

3. **Kierunek wizualny.** Przeczytaj [references/kierunek.md](references/kierunek.md): strony-wzory ze zrzutami, karty stylu w HTML, plan projektu sprawdzony pod kątem domyślności. Po wyborze karty zadaj pytanie [budujemy czy doprecyzowujemy](references/wywiad.md#budujemy-czy-doprecyzowujemy); przy „doprecyzowujemy” wróć do rund wywiadu i ponawiaj to pytanie co dwie rundy.
   *Gotowe, gdy* użytkownik wybrał kartę (albo połączenie elementów kart), brief ma zapisany plan projektu (paleta, pisma, koncepcja układu, jedna rzecz, którą strona ma zapaść w pamięć), a użytkownik wybrał budowę.

4. **Decyzje przed budową.** Przeczytaj [references/budowa.md](references/budowa.md). Zadaj klikane pytania o zakres (cała strona czy kilka pierwszych sekcji) i liczbę wersji (jedna czy 2–3 prototypy), pokaż robocze założenia dla obszarów bez odpowiedzi.
   *Gotowe, gdy* zakres, liczba wersji, technologia i zasady pracy z tekstem są w briefie.

5. **Budowa.** Przed pierwszą linią kodu przeczytaj [references/standard.md](references/standard.md) i [references/tekst.md](references/tekst.md). Buduj według [references/budowa.md](references/budowa.md); kilka wersji pokaż w przełączniku [assets/przelacznik.html](assets/przelacznik.html).
   *Gotowe, gdy* każda wersja przeszła kontrolę z kroku 6.

6. **Kontrola przed pokazaniem.** Według [references/kontrola.md](references/kontrola.md): skrypt `scripts/sprawdz-slop.mjs`, zrzuty na telefonie i komputerze, krytyka zrzutów. Pokaż użytkownikowi dopiero wersję, którą sam poprawiłeś.
   *Gotowe, gdy* skrypt nie zgłasza błędów, każda uwaga jest poprawiona albo uzasadniona, a zrzuty obu szerokości przejrzane.

7. **Dopracowanie.** Po każdym podglądzie pętla z [references/kontrola.md](references/kontrola.md#pętla-dopracowania): klikane pytania, poprawki, zapis w „Decyzjach z podglądów”. Przy prototypach najpierw wybór wersji, potem rozbudowa zwycięzcy.
   *Gotowe, gdy* użytkownik akceptuje całą uzgodnioną stronę i przeszła ona kontrolę przed oddaniem.

8. **Oddanie.** Kontrola przed oddaniem z [references/kontrola.md](references/kontrola.md#przed-oddaniem), krótkie podsumowanie: gdzie otworzyć stronę, co jest tymczasowe (zdjęcia, teksty do potwierdzenia), co zostało otwarte. Publikację (np. na Vercelu) zaproponuj w jednym zdaniu; wykonaj ją tylko na wyraźną prośbę.

Użytkownik może w każdej chwili napisać „budujemy”: wtedy pokaż robocze założenia dla brakujących kluczowych obszarów i przejdź do kroku 4. Karty stylu (krok 3) pomiń tylko wtedy, gdy użytkownik wprost tego chce albo wygląd wynika z istniejących materiałów.

## Pytania klikane

Krótkie wybory (budujemy czy pytamy dalej, zakres, liczba wersji, technologia, pytania po podglądzie) zadawaj narzędziem do pytań z opcjami, jeśli jest dostępne (w Claude Code: AskUserQuestion; do 4 pytań naraz, w każdym 2–4 opcje, opcja „Inne” dochodzi sama). Rekomendowaną opcję daj na początek z dopiskiem „(rekomendacja)”. Bez takiego narzędzia zadaj ten sam wybór tekstem, w formacie rund z wywiadu.

## Zasady stałe

- Fakty tylko od użytkownika: ceny, daty, liczby, opinie, nazwiska, wyniki. Brakujący fakt to otwarte miejsce w briefie i widoczny znacznik na stronie, nigdy wymyślona wartość.
- Tekst oznaczony jako „1:1” wstawiasz bez zmian. Gdy szkodzi stronie, zaproponuj zmianę do akceptacji.
- Preferencje z wywiadu mają pierwszeństwo przed każdą zasadą stylu z tego skilla.
- Publikacja, zakup domeny, podłączenie zewnętrznych usług: tylko na wyraźną prośbę.
