# Casa Lumen

Projekt koncepcyjny do portfolio (stanowisko: wysoki mid / młodszy senior, front-end + UI/UX). Strona fikcyjnej śródziemnomorskiej rezydencji z mieszkaniami na sprzedaż.

- Z użytkownikiem rozmawiaj po polsku. **Wszystkie teksty na stronie są po angielsku.**
- Inspiracja: era-residence.com (układ i przejścia). Nie kopiuj jej tekstów, zdjęć ani kodu.
- W stopce: informacja, że to projekt koncepcyjny.
- Zdjęcia, których jeszcze nie ma: podpisany placeholder w kolorze Travertine z proporcjami.

## Stack
Astro 7 (statyczny, wielostronicowy) + React 19 (komponenty `.tsx`) + TypeScript + SCSS Modules + GSAP (ScrollTrigger) + Lenis. Użytkownik zna Vue, React, SCSS i GSAP. Strona jest w 2D, bez Three.js. Komponenty React renderują się przy buildzie do HTML; `client:*` dostają tylko te, które naprawdę reagują na użytkownika.

Komendy: `npm run dev`, `npm run build` (z kontrolą typów), `npm run preview`, `npm run format`. Na hostingu ustaw `SITE_URL`.

## Struktura
- `src/pages` tylko importy, pobranie danych i układ sekcji, bez stylów i bez przygotowania zdjęć · `src/layouts/BaseLayout.astro` wspólna rama
- `src/components/{layout,ui,home,apartments,contact}`: każdy komponent ma własny folder, np. `home/Hero/Hero.tsx`, `Hero.module.scss`, `Hero.data.ts`, `Hero.images.ts` (rozmiary i kadry zdjęć sekcji; działa tylko przy buildzie, więc importuj go w `.astro`, nigdy w `.tsx`). `.astro` tylko dla podstron, `BaseLayout` i `Seo`. Bez bloków `<style>`
- `src/content/apartments/*.json` jeden plik na apartament, schemat w `src/content.config.ts` · `src/config/site.ts` nazwa, opis, nawigacja
- `src/styles`: `abstracts` (rem, fluid, svh, lvh, up, hover, motion-ok), `base` (tokeny, typografia). Kolory tylko przez zmienne `--color-*`; motyw przełącza `data-theme="day|night"` na `<html>` lub na sekcji
- `src/hooks`: wspólne hooki React: `useMagnetic` (element podąża za kursorem o kilka pikseli), `useGridMotion` (karty przesuwają się na nowe miejsca po zmianie listy), `useStaggeredArrival` (elementy listy wchodzą po kolei przy scrollu w dół, w górę bez animacji)
- Komponent z `home` potrzebny na innej podstronie najpierw przenieś do wspólnego folderu (decyzja użytkownika)
- Gdy filtr lub inna zmiana skraca albo wydłuża stronę, wywołaj `refreshScrollScenes()`, inaczej animacje niżej mają stare pozycje
- `src/scripts/motion.ts`: GSAP tylko przez `loadGsap()` (ładowany na żądanie); Lenis nie działa na telefonie ani przy reduced motion
- Wszystkie pliki graficzne w `src/assets`: `images/{hero,garden,reasons,residence,homes,amenities,architecture,apartments,evenings}`, `icons`, `logo` (oryginały w `logo/original`). Zdjęcia zawsze w `.webp`, każda sekcja ma swój folder, a nazwa pliku to `id` slajdu; oryginały PNG leżą poza projektem w `../graphic`. W `public` tylko `favicon.svg`
- Funkcji `svh()` i `lvh()` używaj tylko tam, gdzie wysokość liczona z ekranu działa na telefonie i bez nich strona by skakała (decyzja użytkownika); style tylko dla desktopu mają zwykłe `svh`. Na dotyku `scripts/viewport.ts` mierzy ją raz i zmienia tylko po obrocie, więc pasek przeglądarki nie porusza strony (hero ma na telefonie stałą wysokość, decyzja użytkownika). Kadr zdjęcia na telefon wybieraj w `media` po szerokości, nie po proporcjach ekranu

## Zasady komponentów (ustalone z użytkownikiem)
- Nie pisz `<img>`, `<picture>` ani `<svg>` w sekcjach. Zdjęcie: `<Image src alt />` (bez `src` pokazuje placeholder; `priority` dla pierwszego ekranu; `src` przygotowuje w `*.images.ts` funkcja `getImageSource()`, a cały folder slajdów `getFolderSources()`). SVG: `<Icon src alt />`, plik importuj z końcówką `?no-inline`, a w pliku daj `id="icon"` i `viewBox`
- Zanim napiszesz nowy element, sprawdź `src/components/ui` (Image, Icon, Button, IconButton, Carousel, SliderControls, SlideNames, CircleLink, RouteMap, ArcText, RollingText, SplitWords, RisingLogo, RollingValue, Select, Breadcrumbs, Section, Logo, Placeholder) i użyj lub rozbuduj istniejący przez propsy
- Tekst każdego pojedynczego przycisku i linku w menu idzie przez `<RollingText>`: po najechaniu wyjeżdża w górę, a ten sam tekst wjeżdża z dołu (`Button` ma to wbudowane)
- Gdy podobny element pojawia się drugi raz, wyciągnij go do `ui` jako jeden komponent z propsami. Różnice to propsy lub warianty, nie kopie. Każdy slider to `ui/Carousel`: zmiana slajdów, odliczanie, gesty, klawisze i animacje (także wejście slajdu za każdym razem, gdy użytkownik dojeżdża do slidera w dół; w górę bez animacji, decyzja użytkownika; dlatego `client:idle`, nie `client:visible`) są w nim, a sekcja daje tylko treść i układ
- Style wspólne należą do komponentu, układ w danym miejscu do rodzica. Klasy łącz przez `cx()`
- Elementy przyklejone do ekranu (nagłówek, pasek) dostają `adaptiveProps`: `scripts/backdrop.ts` sam przełącza ich kolor. Sekcja ze zdjęciem pod nagłówkiem musi mieć `data-photo`
- Przypięcie hero i łuku to CSS `sticky` (mixin `pinned`), GSAP tylko przesuwa i skaluje. Bez animacji sekcje układają się jedna pod drugą
- Przejścia między podstronami to wbudowane View Transitions, bez biblioteki (`base/_transitions.scss`): stara strona przybliża się do 1,2 i rozpływa w kolorze tła, nowa schodzi z 1,2 do 1 (decyzja użytkownika). Włącza je `<style>` w `<head>` w `BaseLayout.astro`; nie przenoś go do pliku CSS, bo wtedy część przejść się nie odpala. Link do strony, na której już jesteśmy (np. logo na głównej), przewija na jej górę zamiast przeładować (`scripts/same-page.ts`)
- `data-on-photo` na elemencie leżącym na przyciemnionym zdjęciu: tekst jest jasny także w dzień, a logo dzienne całe jasne

## Podstrony
- `/` strona główna
- `/contact` kontakt; prowadzą tu wszystkie przyciski "Book a call" i link w menu (decyzja użytkownika: przyciski prowadzą do podstron, nie do sekcji). Wygląd roboczy, nie ma go w Figmie
- `/apartments` lista z filtrami i sortowaniem (`apartments/ApartmentList`, ramki 78-980 lista, 78-1247 otwarty filtr, 78-1331 po filtrowaniu; dolna część: `apartments/Evenings`, ramki 78-1425, 78-1479, 78-1503, 78-1545: zdjęcie `images/evenings/terrace.webp` od razu na całą szerokość, bez powiększania, z paralaksą zdjęcia i napisu "Longer evenings", potem zwęża się jak na głównej, a pod nim ten sam kontakt). Zdjęcie jest powiększone z 864 x 1152 px, większego nie ma. Ścieżka "Home / Apartments" (`layout/PagePath`) stoi przyklejona pod logo, a na końcu strony zmienia się w "To top". Filtry są w adresie (`?type=penthouse&bedrooms=3&sort=largest`), a slider na głównej linkuje do gotowego filtra. Trzy karty ze zdjęciem widać tylko na liście bez filtrów. Karta apartamentu nie ma linku "View apartment" z Figmy: na hoverze unosi się, a wszystkie jej teksty przewijają się litera po literze jak w przycisku (decyzja użytkownika). Nagłówek jak na głównej, bez kolorowego tła pod "Menu" z Figmy (decyzja użytkownika), a jego przycisk to na podstronach apartamentów "Book a call"
- `/apartments/[id]` osobny adres każdego apartamentu, dane z kolekcji `src/content/apartments`: 21 mieszkań w 4 typach (`src/config/apartments.ts`), numery, metraże i bloki z Figmy, ceny i opisy zmyślone. Rzuty: `images/apartments/<numer>.webp`, oryginały w `../graphic/aprats`. Wygląd roboczy

## Design system
Figma: https://www.figma.com/design/DrOXAJuVXPcDrP34qXyAJp/Casa-Lumen (strony HOME, Design System, Logo). Plan Starter: limit połączenia MCP jest wyczerpany. Projekt da się obejrzeć w przeglądarce bez logowania: `figma.com/proto/DrOXAJuVXPcDrP34qXyAJp/Casa-Lumen?node-id=<id>&page-id=7%3A142&scaling=min-zoom&hide-ui=1` przy oknie 1920 x 1080. Hero: 12-127 dzień góra, 12-157 dzień po scrollu, 12-190 noc góra, 12-220 noc po scrollu, 14-460/14-636 łuk na starcie, 14-514/14-692 pełny łuk z napisem, 14-600/14-780 slider (dzień/noc), 15-818/15-819 ogród (dzień/noc, ramka wyższa niż ekran, trzeba przewinąć). Przed budową sekcji obejrzyj jej ramkę i porównaj wynik.

| Kolor | HEX | Użycie |
|---|---|---|
| Limestone | #F6F1E8 | tło w dzień, tekst w nocy |
| Travertine | #D9C7A7 | powierzchnie, linie, placeholdery |
| Midnight | #101A2E | tekst w dzień, tło w nocy |
| Bougainvillea | #A8245A (hover: wypełnienie Midnight) | przycisk w dzień, tekst Limestone |
| Olive | #56624A | tagi, informacje dodatkowe |
| Lagoon | #4FB3BF (hover: wypełnienie Limestone) | przycisk w nocy, tekst Midnight |

Fonty: **Lora** (nagłówki, równe cyfry) i **Manrope** (tekst). Rozmiary przy szerokości 1920:
Display/Hero Lora 256/100%, -3% · Display/Section Lora 128/110%, -2% · Tagline Lora Italic 44/140% · H3 Lora 32/120% · Body Manrope 16/155% · Label Manrope SemiBold 16 i 14.

Przycisk: pigułka, padding 16/32. Hover i fokus przycisku primary: kolor `--color-action-hover` wjeżdża łukiem z dołu, a litery przewijają się po kolei (`RollingText isStaggered`). Karty i obrazy: promień 16. Margines boczny 96.

## Logo
`src/assets/logo/`: łuk (dom), słońce i odbicie w basenie. W nocy słońce zmienia się w księżyc. Poniżej 48 px używaj `mark-small.svg`.

## Strona główna: kolejność scrolla (1920 x 1080)
Stałe przez całą stronę: nagłówek (znak po lewej, przycisk "View apartments" i "Menu" ze słońcem po prawej; na telefonie bez przycisku) oraz pasek postępu po lewej (x ok. 144): linia 400 px, po której zjeżdża liczba 00-100, pod nią obrócony o 90° napis "Scroll" i strzałka. Kolory nagłówka i paska dopasowują się do tła.

**Menu** (`layout/SiteMenu`, `layout/MenuToggle`, ramki 69-1543, 69-1554, telefon 69-1565, 69-1567), wspólne dla wszystkich podstron: łuk Midnight rośnie z dołu i zakrywa ekran, potem wchodzą linki (Home, Apartments, Contact) i zdjęcie w łuku; słońce zmienia się w krzyżyk. Zamykanie odwraca ruch. Całość to przejścia CSS sterowane przez `data-menu="open"` na nagłówku, więc kliknięcie w połowie ruchu zawraca łuk; `SiteMenu.motion.ts` tylko przełącza, trzyma stronę w miejscu i obsługuje Escape, bez Reacta i GSAP. Kolory nagłówka zmienia `backdrop.ts`, gdy łuk do nich dojedzie (`data-menu-arch`). Przy otwartym menu przycisk "View apartments" znika, bo ten sam link jest w menu (decyzja użytkownika, w Figmie zostaje).

0. **Loader** (`home/Intro`, nie ma go w Figmie): raz na wizytę (`sessionStorage`), tylko na stronie głównej; pomijany przy `/#sekcja`, odświeżeniu i reduced motion. Logo rysuje się samo (`ui/RisingLogo`), na dole licznik 00-100, potem łuk logo rośnie jako okno na hero (`clip-path`). Czeka na zdjęcie hero i fonty, od 1,5 do 3,5 s; scroll, klawisz lub dotknięcie skraca czekanie. Stan to `data-intro="load|open"` na `<html>`: ustawia go `Intro.gate.js` w `<head>`, prowadzi `Intro.motion.ts` jako mały skrypt bez Reacta. Teksty, punkty i zdjęcie hero wchodzą przy **każdym** wejściu na stronę główną, także po odświeżeniu i powrocie (decyzja użytkownika); sam loader oznacza `data-loader`. Elementy, które mają wejść razem z hero, dostają mixin `after-intro` (nagłówek i pasek z `$loader-only`).
1. **Hero, góra.** Kwadratowe zdjęcie `hero/{day,night}.webp` od górnej krawędzi. "Casa Lumen", hasło "A home full of light" i przełącznik dzień/noc: sam tekst "BY DAY" i "BY NIGHT" z kreską pośrodku, bez ikon. Aktywna opcja jest pełna, druga przygaszona, a kreska rozjaśnia się w stronę aktywnej. Przy scrollu napisy odjeżdżają w górę razem ze stroną i przechodzą pod nagłówkiem, bez szybkiego znikania (decyzja użytkownika). Na desktopie mają paralaksę: tytuł jedzie o 45% szybciej niż zdjęcie, hasło o 30%, przełącznik o 15% (`--drift` w `Hero.module.scss`).
2. **Hero po scrollu.** Zdjęcie przesuwa się o 840 px w górę. Trzy punkty adnotacji (środki: 836,410 / 960,770 / 1772,487). Na desktopie karta otwiera się po najechaniu, a punkt i, wolniej, karta lekko podążają za kursorem (`useMagnetic`); na telefonie po dotknięciu. Karta 320 x 400 w kształcie łuku, np. "Local stone".
3. **Łuk.** Hero przypięte. Najpierw przez 0,8 ekranu powiększa się samo zdjęcie (punkty stoją), dopiero potem z dołu wyjeżdża łuk w kolorze tła (Limestone w dzień, Midnight w nocy), rośnie i wypełnia ekran. Na łuku biegnie napis "Three reasons to live in the light" (w kodzie: SVG textPath), pod nim znak, linia i "Sun, stone and sea, all year round".
4. **Slider 3 powodów.** Tytuł 128 px, obraz 712 x 400, strzałki, licznik 1-3 i linia postępu, krótki opis. Slajdy: "Built around the sun" (opis: "Every living room and terrace faces south, so daylight follows you from breakfast to the last swim of the evening."), "Made of local stone", "Only a few neighbours". Slajdy zmieniają się same co 3 s (`useAutoplay`), linia zapełnia się od zera dla każdego slajdu osobno, bez przycisku pauzy (decyzja użytkownika); kursor na zdjęciu lub fokus klawiatury wstrzymuje odliczanie. Pełny ekran tylko na desktopie; na telefonie i tablecie w pionie sekcja ma wysokość treści, a niebo ze zdjęcia ogrodu wchodzi pod jej koniec. Zdjęcia: `images/reasons/{sun,stone,neighbours}.webp` (z `slide-1`, `slide-2`, `slide-3`).
5. **Ogród z cytatem.** `garden/{day,night}.webp` styka się bez przerwy ze slajdem, niebo u góry ma kolor tła sekcji. Zdjęcie (1920 x 1430) dojeżdża do dolnej krawędzi i stoi, a cytat pojawia się słowo po słowie na wodzie po prawej: Lora 32, od x 1180. Tekst w Figmie to wypełniacz ze strony-inspiracji, nie używaj go. Cytat w kodzie to propozycja: `GardenQuote.data.ts`.
6. **Rezydencja, scena jadąca w prawo** (`home/Residence`, ramka 37-421: jedna szeroka 6880 x 1080, w podglądzie Figmy trzeba ją przewinąć w bok). Od tej sekcji tryb dzień/noc już nie działa: sekcja ma `data-theme="day"`, a `backdrop.ts` przekazuje ten motyw nagłówkowi. Trzy części: wstęp "Eight homes…" z kwiatami w rogach, "Above the quiet coast" ze zdjęciem tarasu i tekstem "Between the old town and the sea", "Everything close, nothing loud" z linią odległości (`ui/RouteMap`). Wejścia (przy każdym dojechaniu w dół, w górę bez animacji): słowa wstępu i znak od dołu, tytuł "Above the quiet coast" litera po literze (`SplitWords byLetter`), zdjęcie jako łuk z logo, który otwiera się do pełnego kadru, tekst słowo po słowie (`onArrival` i `addWords` w `scripts/reveal.ts`, wspólne dla sekcji; `onArrival` patrzy, gdzie element naprawdę jest na ekranie, bo pozycje mierzone przez ScrollTrigger są błędne w przypiętej sekcji po odświeżeniu w połowie strony). Na desktopie scroll przesuwa scenę 1:1, wymiary są w px ramki przez `px()`. Na telefonie, tablecie w pionie i przy reduced motion części są jedna pod drugą, a linia biegnie w dół.
7. **Slider typów mieszkań** (`home/Homes`, ramki 39-514, 39-555, 39-596): tło Travertine, zawsze motyw dzienny, zdjęcie 530 x 700, tytuł 160 px na jego dolnej krawędzi, slajd co 5 s. Zdjęcia: `images/homes/{garden,terrace,penthouse}.webp`. Przyciski (`Button variant="outline"`) prowadzą do `/apartments` z włączonym filtrem typu.
8. **Udogodnienia** (`home/Amenities`, ramki 39-719, 39-756, 39-793, 39-830, 39-867): zdjęcie na cały ekran, 5 slajdów co 5 s. Desktop ma listę nazw z zapełniającą się kreską (`getName` w `Carousel`) i okrągły link "Book a call". Telefon i tablet w pionie: **stała wysokość w rem, nigdy vh** (decyzja użytkownika: strona nie może skakać przy pasku przeglądarki), strzałki zamiast nazw. Zdjęcia: `images/amenities/{privacy,pool,parking,spa,gardens}.webp`.
9. **Architektura** (`home/Architecture`, ramki 39-938, 39-963, 39-988, 39-1012): scena przypięta przez `sticky`. Kwiaty rozsuwają się na boki jak kurtyna i zasłaniają zdjęcie tylko częściowo (decyzja użytkownika), zdjęcie rośnie z małego okna (`clip-path`) do pełnego ekranu, a napis "ARCHITECTURE" wysuwa się zza jego górnej krawędzi. Potem zdjęcie (na desktopie 2880 x 2160) przewija się zwykłym scrollem do cytatu na trawniku i linku "Book a call". Wymiary startowe to zmienne `--start-*` w stylach. Zdjęcie `images/architecture/house.webp` jest powiększone z `luxury.png` (1448 px), większego nie ma.
10. **Kontakt i stopka** (`layout/Contact`, wspólny z `/apartments`; `layout/SiteFooter`, ramki 41-1102 i 41-1139): po cytacie zwęża się sam kontener zdjęcia z sekcji 9 (`clip-path`), a zdjęcie w środku zostaje w tej samej szerokości (decyzja użytkownika). Kończy na połowie szerokości ekranu, na telefonie na 70% (w Figmie 600 z 1920 px, użytkownik chciał szersze; wspólne `scripts/photo-exit.ts`, `--end-side`), na tle Midnight, a kontakt rośnie i rozjaśnia się. Treść ma motyw nocny, nagłówek zostaje w dziennym. Stopka jest wspólna dla wszystkich podstron. Przy końcu strony "Scroll" w pasku postępu zmienia się w przycisk "To top". W Figmie są jeszcze linki "Privacy policy" i "Terms of use"; nie ma ich, bo nie ma takich podstron.

Zdjęcia dnia i nocy pokrywają się co do piksela: przełączaj je przez krycie, oba w tym samym kadrze.

## Wymagania
- Telefon od początku (390 x 844), osobny pionowy kadr hero. Bez hovera: adnotacje otwiera dotknięcie, karta jako panel przy dolnej krawędzi z odstępem równym marginesowi strony. Punkty przeliczaj razem z kadrowaniem `object-fit: cover`.
- `prefers-reduced-motion`: bez przypinania i ruchu, treść w całości dostępna.
- Klawiatura, widoczny focus, kontrast WCAG AA, wysoki wynik Lighthouse.
- Najpierw działająca, responsywna sekcja, potem animacje. Pracuj sekcja po sekcji i pokazuj podgląd.
