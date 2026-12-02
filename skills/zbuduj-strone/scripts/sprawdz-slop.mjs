#!/usr/bin/env node
// Wykrywa typowe oznaki AI-slopu w kodzie i tekście strony.
// Angielskie listy słów i fraz: wybór z copy-tells.md ze skilla tasteskill (Leonxlnx, MIT, Copyright (c) 2026 Leonxlnx).
// Licencja: licenses/MIT-taste-skill.txt, szczegóły: NOTICE.md.
// Bez zależności: wystarczy Node 18+.
//
// Użycie: node sprawdz-slop.mjs [katalog-lub-plik ...] [--json]
// Linia z komentarzem zawierającym "slop-ok" (albo linia tuż pod takim komentarzem) jest pomijana.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, basename, relative } from 'node:path';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log('Użycie: node sprawdz-slop.mjs [katalog-lub-plik ...] [--json]');
  process.exit(0);
}
const asJson = args.includes('--json');
const roots = args.filter((a) => !a.startsWith('--'));
if (roots.length === 0) roots.push('.');

const SKIP_DIRS = new Set(['node_modules', '.git', '.next', 'dist', 'out', 'build', '.vercel', '.astro', '.svelte-kit', 'coverage']);
const STYLE_EXT = new Set(['.css', '.scss']);
const MARKUP_EXT = new Set(['.html', '.htm', '.jsx', '.tsx', '.astro', '.vue', '.svelte', '.md', '.mdx']);
const SCRIPT_EXT = new Set(['.js', '.mjs', '.ts']);
const ALL_EXT = new Set([...STYLE_EXT, ...MARKUP_EXT, ...SCRIPT_EXT]);
const SKIP_FILES = new Set(['BRIEF.md', 'README.md', 'CHANGELOG.md', 'LICENSE.md', 'SKILL.md', 'AGENTS.md', 'CLAUDE.md', 'DESIGN.md', 'PRODUCT.md', 'CONTRIBUTING.md']);

// ---------- zbieranie plików ----------

function walk(path, out) {
  if (!existsSync(path)) return;
  const st = statSync(path);
  if (st.isFile()) {
    out.push(path);
    return;
  }
  const entries = readdirSync(path);
  if (entries.includes('SKILL.md')) return; // katalog skilla, nie strona
  for (const name of entries) {
    if (SKIP_DIRS.has(name) || name.startsWith('.')) continue;
    walk(join(path, name), out);
  }
}

const files = [];
for (const r of roots) walk(r, files);
const targets = files.filter((f) => {
  const ext = extname(f).toLowerCase();
  if (!ALL_EXT.has(ext)) return false;
  if (SKIP_FILES.has(basename(f))) return false;
  if (/\.min\.(js|css)$/.test(f)) return false;
  return true;
});

// ---------- pomocnicze ----------

const findings = [];
function report(level, id, file, line, text, hint) {
  findings.push({ level, id, file: relative(process.cwd(), file) || file, line, text: text.trim().slice(0, 140), hint });
}

// Zastępuje znaki (poza końcami linii) spacjami, żeby zachować numery linii.
const blank = (s) => s.replace(/[^\n]/g, ' ');

// Tekst widoczny dla odwiedzającego (dla HTML i Markdown); numery linii zachowane.
function visibleText(src, ext) {
  let s = src;
  if (ext === '.html' || ext === '.htm' || ext === '.astro' || ext === '.vue' || ext === '.svelte') {
    s = s.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, blank);
    s = s.replace(/<!--[\s\S]*?-->/g, blank);
    s = s.replace(/<[^>]*>/g, blank);
  }
  if (ext === '.md' || ext === '.mdx') {
    s = s.replace(/```[\s\S]*?```/g, blank);
  }
  if (SCRIPT_EXT.has(ext)) {
    // Zostają tylko treści napisów ('…', "…", `…`); komentarze i kod znikają.
    let out = '';
    const re = /\/\/[^\n]*|\/\*[\s\S]*?\*\/|(["'])(?:\\.|(?!\1)[^\\\n])*\1|`(?:\\.|[^\\`])*`/g;
    let last = 0, m;
    while ((m = re.exec(s))) {
      out += blank(s.slice(last, m.index));
      const t = m[0];
      out += t.startsWith('/') ? blank(t) : ' ' + t.slice(1, -1) + ' ';
      last = m.index + t.length;
    }
    s = out + blank(s.slice(last));
  }
  return s;
}

const lineOf = (src, index) => src.slice(0, index).split('\n').length;

function isIgnored(lines, n) {
  // n: numer linii od 1
  return /slop-ok/.test(lines[n - 1] || '') || /slop-ok/.test(lines[n - 2] || '');
}

// Odcień i nasycenie koloru (#rgb, #rrggbb, rgb(), hsl()); null, gdy nie da się odczytać.
function hueSat(color) {
  let r, g, b;
  let m = color.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (m) {
    let h = m[1];
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    r = parseInt(h.slice(0, 2), 16); g = parseInt(h.slice(2, 4), 16); b = parseInt(h.slice(4, 6), 16);
  } else if ((m = color.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i))) {
    [r, g, b] = [m[1], m[2], m[3]].map(Number);
  } else if ((m = color.match(/^hsla?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%/i))) {
    return { h: Number(m[1]) % 360, s: Number(m[2]) / 100 };
  } else return null;
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (d === 0) return { h: 0, s: 0 };
  let h;
  if (max === r) h = ((g - b) / d) % 6; else if (max === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  const l = (max + min) / 2;
  const s = d / (1 - Math.abs(2 * l - 1));
  return { h, s };
}

// ---------- reguły liniowe ----------

const L = '\\p{L}';
const word = (stem) => new RegExp(`(?<!${L})${stem}`, 'iu');

const DEFAULT_FONTS = ['Inter', 'Roboto', 'Arial', 'Helvetica', 'Open Sans', 'Poppins', 'Montserrat', 'system-ui', '-apple-system', 'Segoe UI'];
const AI_FONTS = ['DM Sans', 'DM Serif Display', 'DM Serif Text', 'Space Grotesk', 'Space Mono', 'IBM Plex Sans', 'IBM Plex Serif', 'IBM Plex Mono', 'Outfit', 'Plus Jakarta Sans', 'Instrument Sans', 'Instrument Serif', 'Fraunces', 'Playfair Display', 'Cormorant', 'Cormorant Garamond', 'Lora', 'Newsreader', 'Syne', 'Crimson Text', 'Crimson Pro'];
const normFont = (f) => f.trim().replace(/^['"]|['"]$/g, '').toLowerCase();

const lineRules = [
  {
    id: 'fonty-google', level: 'BŁĄD', exts: ALL_EXT,
    re: /fonts\.(googleapis|gstatic)\.com/i,
    hint: 'Fonty z serwerów Google przesyłają IP odwiedzającego (RODO). Pobierz pliki woff2 do projektu albo użyj next/font (budowa.md#fonty).',
  },
  {
    id: 'gradient-na-tekscie', level: 'BŁĄD', exts: ALL_EXT,
    re: /background-clip\s*:\s*text|(?<![\w-])bg-clip-text(?![\w-])/i,
    hint: 'Gradient na tekście to jedna z najczęstszych oznak AI. Akcent przez rozmiar lub grubość.',
  },
  {
    id: 'kolorowy-pasek', level: 'UWAGA', exts: ALL_EXT,
    re: /border-(left|inline-start)\s*:\s*([2-9]|\d{2,})px|(?<![\w-])border-l-(2|4|8)(?![\w-])/i,
    hint: 'Gruby kolorowy pasek z lewej strony karty lub cytatu. Wyróżnij układem albo tłem.',
  },
  {
    id: 'pigulka', level: 'UWAGA', exts: ALL_EXT,
    re: /border-radius\s*:\s*(999|9999|100)px|border-radius\s*:\s*\d{2,}rem|<span[^>]*rounded-full/i,
    hint: 'Kształt pigułki. W porządku dla małych kontrolek; jako odznaka nad nagłówkiem do usunięcia.',
  },
  {
    id: 'szklo', level: 'UWAGA', exts: ALL_EXT,
    re: /backdrop-filter\s*:\s*[^;]*blur|(?<![\w-])backdrop-blur(-\w+)?(?![\w-])/i,
    hint: 'Szkło i rozmycie jako dekoracja. Pełne tło, chyba że efekt ma konkretną funkcję.',
  },
  {
    id: 'rozmyte-plamy', level: 'UWAGA', exts: ALL_EXT,
    re: /filter\s*:\s*blur\(\s*([2-9]\d|\d{3,})px|(?<![\w-])blur-(2xl|3xl)(?![\w-])/i,
    hint: 'Mocno rozmyte plamy w tle. Płaskie tło albo faktura ze świata tematu.',
  },
  {
    id: 'twardy-cien', level: 'UWAGA', exts: ALL_EXT,
    re: /box-shadow\s*:\s*-?[1-9]\d*px\s+-?[1-9]\d*px\s+0(px)?[\s;]/i,
    hint: 'Twardy przesunięty cień. Tylko w świadomie neobrutalistycznym kierunku.',
  },
  {
    id: 'czysta-czern-biel', level: 'UWAGA', exts: ALL_EXT,
    re: /(?:^|[\s;{])(?:--[\w-]+|color|background(?:-color)?|fill|stroke|border(?:-color)?)\s*:\s*(#000(?:000)?|#fff(?:fff)?|black|white)\s*[;}!]|(?<![\w:-])(bg|text)-(black|white)(?![\w/-])/i,
    hint: 'Czysta czerń lub biel wygląda na niezaprojektowaną. Zabarw odcieniem z palety.',
  },
  {
    id: 'paleta-ai', level: 'UWAGA', exts: ALL_EXT,
    re: /#d97757|#f4f1ea/i,
    hint: 'Kremowe tło lub terakota typowe dla stron generowanych przez AI (kierunek.md#kalibracja).',
  },
  {
    id: 'strzalka-w-przycisku', level: 'UWAGA', exts: MARKUP_EXT,
    re: /[\p{L}\p{N}.!?]\s*(→|&rarr;|-&gt;)\s*(<\/|$|['"`])/u,
    hint: 'Strzałka doklejona do tekstu przycisku lub linku. Czasownik w przycisku wystarcza.',
  },
  {
    id: 'numeracja-sekcji', level: 'UWAGA', exts: MARKUP_EXT,
    re: />\s*(?:\/\s*)?0[1-9]\s*(?:[.\/–—-]\s*)?</,
    hint: 'Numeracja 01/02/03. Tylko gdy treść jest prawdziwą sekwencją kroków.',
  },
  {
    id: 'etykieta-wersalikami', level: 'UWAGA', exts: MARKUP_EXT,
    re: /class(?:Name)?\s*=\s*["'{`][^"'`]*(?<![\w-])uppercase(?![\w-])[^"'`]*(?<![\w-])tracking-(wide|wider|widest|\[)/,
    hint: 'Etykieta wersalikami z rozstrzeleniem (zwykle nad nagłówkiem). Usuń; nagłówek niesie się sam.',
  },
  {
    id: 'tekst-zastepczy', level: 'BŁĄD', exts: new Set([...MARKUP_EXT, ...SCRIPT_EXT]),
    re: /lorem ipsum|(^|[>"'`]\s*)\[(nazwa|imię|imie|firma|company|name|need|tu wstaw)[^\]]*\]/i,
    hint: 'Tekst zastępczy na stronie. Prawdziwa treść albo uzgodniony, opisany znacznik.',
  },
];

// Tailwind: fioletowo-niebieskie gradienty
const twPurpleGradient = /(?<![\w-])bg-(gradient|linear|radial|conic)-[\w-[\]]+[^"'`]*(from|via|to)-(purple|violet|indigo|fuchsia)-\d/;
const cssGradient = /(linear|radial|conic)-gradient\(([^;]*)/i;
const colorToken = /#[0-9a-f]{3,6}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/gi;

// ---------- reguły tekstu ----------

const STOCK_PHRASES = [
  'odkryj moc', 'twoja podróż', 'w dzisiejszym szybko', 'w dzisiejszych czasach', 'na wyższy poziom', 'nowa jakość',
  'dołącz do tysięcy', 'dołącz do setek', 'nie szukaj dalej', 'na wyciągnięcie ręki', 'w zaledwie kilku', 'kilku kliknięć',
  'gotowy na zmianę', 'gotowa na zmianę', 'przekonaj się sam', 'zaufały nam', 'zaufali nam', 'w sercu miasta',
  'to nie tylko', 'szyte na miarę', 'szyty na miarę', 'z pasją do', 'uwolnij', 'odkryj świat',
  "in today's fast-paced", 'unlock the power', 'the future of', 'say goodbye to', 'look no further', 'at your fingertips',
  'in just a few clicks', 'join thousands', 'trusted by', 'imagine a world', 'ready to transform', 'one-stop shop',
];
const EMPTY_CTA = ['dowiedz się więcej', 'czytaj więcej', 'kliknij tutaj', 'learn more', 'read more', 'click here'];
const EMPTY_CTA_SINGLE = ['więcej', 'sprawdź', 'odkryj', 'poznaj', 'discover', 'explore', 'more'];
const EMPTY_WORDS = [
  'innowacyjn', 'kompleksow', 'wyjątkow', 'unikaln', 'najwyższej jakości', 'rewolucyjn', 'przełomow', 'holistyczn',
  'synergi', 'bezproblemow', 'bezkonkurencyjn', 'ekosystem', 'światowej klasy', 'nowoczesnych rozwiązań', 'innowacyjnych rozwiązań',
  'seamless', 'cutting-edge', 'revolutionary', 'transformative', 'world-class', 'best-in-class', 'game-chang', 'state-of-the-art',
  'elevate', 'empower', 'supercharge', 'unleash', 'leverage', 'robust', 'delve', 'tapestry',
];
const VIRTUE_WORDS = ['szczer', 'uczciw', 'rzeteln', 'przemyślan', 'naprawdę', 'po prostu', 'honest', 'genuinely', 'truly', 'thoughtful'];

const stockRes = STOCK_PHRASES.map((p) => [p, word(p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))]);
const ctaRes = EMPTY_CTA.map((p) => [p, word(p)]);
const ctaSingleRe = new RegExp(`(>|["'\`])\\s*(${EMPTY_CTA_SINGLE.join('|')})\\s*(<|["'\`])`, 'iu');
const emptyRes = EMPTY_WORDS.map((p) => [p, word(p)]);
const virtueRes = VIRTUE_WORDS.map((p) => [p, word(p)]);

const EMOJI_OK = new Set(['©', '®', '™', '↻']);
const emojiRe = /\p{Extended_Pictographic}/gu;

// ---------- przegląd plików ----------

const project = { motion: [], reducedMotion: false, reveal: [] };

for (const file of targets) {
  const ext = extname(file).toLowerCase();
  const src = readFileSync(file, 'utf8');
  if (src.includes('proto-picker-highlight')) continue; // przełącznik prototypów
  const lines = src.split('\n');

  // reguły liniowe
  lines.forEach((line, i) => {
    const n = i + 1;
    if (isIgnored(lines, n)) return;
    for (const r of lineRules) {
      if (r.exts.has(ext) && r.re.test(line)) report(r.level, r.id, file, n, line, r.hint);
    }
    // fioletowe gradienty
    let purple = twPurpleGradient.test(line);
    const g = line.match(cssGradient);
    if (!purple && g) {
      const cols = (g[2].match(colorToken) || []).map(hueSat).filter(Boolean);
      purple = cols.some((c) => c.h >= 230 && c.h <= 300 && c.s > 0.3);
    }
    if (purple) report('UWAGA', 'fioletowy-gradient', file, n, line, 'Fioletowo-niebieski gradient to znak rozpoznawczy stron z AI. Płaskie pola koloru z palety.');
    // fonty
    const ff = line.match(/font-family\s*:\s*([^;}]+)/i);
    if (ff) {
      const first = normFont(ff[1].split(',')[0]);
      if (first.startsWith('var(')) {
        // zmienna, sprawdzi się w miejscu definicji
      } else if (DEFAULT_FONTS.some((f) => f.toLowerCase() === first)) {
        report('UWAGA', 'domyslny-font', file, n, line, 'Domyślny krój jako główne pismo. Wybierz krój ze świata tematu (kierunek.md#pisma).');
      } else if (AI_FONTS.some((f) => f.toLowerCase() === first)) {
        report('UWAGA', 'font-z-nawyku', file, n, line, 'Krój, po który modele sięgają odruchowo. Zostaw tylko z powodem, którego nie spełni inny krój.');
      }
    }
    const nf = line.match(/import\s*\{([^}]+)\}\s*from\s*['"]next\/font\/google['"]/);
    if (nf) {
      const names = nf[1].split(',').map((s) => s.trim().replace(/_/g, ' ').toLowerCase());
      if (names.some((x) => DEFAULT_FONTS.some((f) => f.toLowerCase() === x) || AI_FONTS.some((f) => f.toLowerCase() === x))) {
        report('UWAGA', 'font-z-nawyku', file, n, line, 'Domyślny albo nadużywany krój. Wybierz krój ze świata tematu (kierunek.md#pisma).');
      }
    }
    // ruch
    if (/@keyframes|animation(-name)?\s*:|(?<![\w-])animate-(?!none)[\w-]+|IntersectionObserver|data-aos|from\s+['"](framer-motion|motion\/react|gsap)['"]/.test(line)) {
      project.motion.push({ file, n, line });
    }
    if (/prefers-reduced-motion|motion-reduce:|motion-safe:|useReducedMotion|reducedMotion/.test(line)) project.reducedMotion = true;
    if (/data-aos|whileInView|(?<![\w-])(reveal|fade-up|fade-in-up|slide-up|animate-on-scroll)(?![\w-])/.test(line)) {
      project.reveal.push({ file, n, line });
    }
  });

  // bloki CSS: etykiety wersalikami, zestaw kart z cieniem
  if (STYLE_EXT.has(ext) || ext === '.html' || ext === '.htm' || ext === '.astro' || ext === '.vue' || ext === '.svelte') {
    const blockRe = /([^{}]+)\{([^{}]*)\}/g;
    let m;
    while ((m = blockRe.exec(src))) {
      const body = m[2];
      const n = lineOf(src, m.index + m[0].indexOf(m[1].trim()));
      if (isIgnored(lines, n) || /slop-ok/.test(body)) continue;
      const ls = body.match(/letter-spacing\s*:\s*([\d.]+)(em|rem|px)/i);
      const spaced = ls && ((ls[2] === 'px' && Number(ls[1]) >= 1) || (ls[2] !== 'px' && Number(ls[1]) >= 0.05));
      if (/text-transform\s*:\s*uppercase/i.test(body) && spaced) {
        report('UWAGA', 'etykieta-wersalikami', file, n, m[1], 'Wersaliki z rozstrzeleniem (zwykle etykieta nad nagłówkiem). Usuń albo uzasadnij.');
      }
      const rad = body.match(/border-radius\s*:\s*([\d.]+)(px|rem)/i);
      const radPx = rad ? Number(rad[1]) * (rad[2] === 'rem' ? 16 : 1) : 0;
      if (radPx >= 16 && /box-shadow\s*:\s*(?!none)[^;]*?-?\d+(?:px)?\s+-?\d+(?:px)?\s+[1-9]\d*px/i.test(body)) {
        report('UWAGA', 'karta-z-cieniem', file, n, m[1], 'Zaokrąglona karta z miękkim cieniem jako pojemnik. Treść bez pojemnika albo jeden sposób wyniesienia, promień 12–16 px.');
      }
    }
  }

  // Tailwind: zestaw kart z cieniem
  if (MARKUP_EXT.has(ext)) {
    const cards = [];
    lines.forEach((line, i) => {
      if (isIgnored(lines, i + 1)) return;
      for (const c of line.match(/class(?:Name)?\s*=\s*["'`][^"'`]*["'`]/g) || []) {
        if (/(?<![\w-])rounded-(xl|2xl|3xl)(?![\w-])/.test(c) && /(?<![\w-])shadow(-sm|-md|-lg|-xl|-2xl)?(?![\w-])/.test(c)) cards.push(i + 1);
      }
    });
    if (cards.length >= 3) report('UWAGA', 'karta-z-cieniem', file, cards[0], lines[cards[0] - 1], `Zaokrąglone karty z cieniem w ${cards.length} miejscach (linie ${[...new Set(cards)].slice(0, 6).join(', ')}). Czy to domyślny pojemnik?`);
  }

  // Powtarzalne bloki kart: ta sama klasa 3–4 razy, każda z nagłówkiem h3
  if (MARKUP_EXT.has(ext)) {
    const byClass = new Map();
    const clsRe = /class(?:Name)?\s*=\s*["']([^"']+)["']/g;
    let m;
    while ((m = clsRe.exec(src))) {
      const after = src.slice(m.index, m.index + 700);
      if (!/<h3\b/i.test(after)) continue;
      const key = m[1].trim();
      if (!byClass.has(key)) byClass.set(key, []);
      byClass.get(key).push(m.index);
    }
    for (const [cls, idx] of byClass) {
      if (idx.length >= 3 && idx.length <= 4) {
        const n = lineOf(src, idx[0]);
        if (isIgnored(lines, n)) continue;
        const iconish = idx.every((p) => /<svg|<i\b|<img|icon/i.test(src.slice(p, p + 500)));
        if (iconish) report('UWAGA', 'trzy-takie-same-karty', file, n, `class="${cls}"`, `${idx.length} identyczne bloki z ikoną i nagłówkiem. Czy treść nie potrzebuje innej formy (lista, tabela, jeden duży element)?`);
      }
    }
  }

  // tekst widoczny (w plikach .ts/.js: treść napisów, np. src/content/*.ts)
  if (MARKUP_EXT.has(ext) || SCRIPT_EXT.has(ext)) {
    const text = visibleText(src, ext);
    const tlines = text.split('\n');
    let exclaims = [];
    let virtues = [];
    tlines.forEach((t, i) => {
      const n = i + 1;
      if (!t.trim() || isIgnored(lines, n)) return;
      for (const [p, re] of stockRes) if (re.test(t)) report('BŁĄD', 'gotowa-fraza', file, n, lines[i], `„${p}” to gotowa fraza AI. Wstaw fakt, który zastępuje (tekst.md).`);
      for (const [p, re] of ctaRes) if (re.test(t)) report('BŁĄD', 'pusty-przycisk', file, n, lines[i], `„${p}” nic nie mówi. Przycisk to czasownik i to, co odbiorca dostaje.`);
      for (const [p, re] of emptyRes) if (re.test(t)) report('UWAGA', 'puste-slowo', file, n, lines[i], `„${p}…” zastępuje fakt. Co dokładnie, ile, dla kogo?`);
      for (const [p, re] of virtueRes) if (re.test(t)) virtues.push({ n, p });
      for (const ch of t.match(emojiRe) || []) {
        const cp = ch.codePointAt(0);
        if (cp >= 0x2190 && cp <= 0x21ff) continue; // strzałki
        if (!EMOJI_OK.has(ch)) { report('BŁĄD', 'emoji', file, n, lines[i], `Emoji „${ch}” w treści. Ikona z jednej biblioteki albo nic.`); break; }
      }
      if (ext === '.html' || ext === '.htm' || ext === '.md' || ext === '.mdx' || ext === '.astro') {
        if (/\p{L}!(\s|$)/u.test(t)) exclaims.push(n);
      }
    });
    // przyciski jednowyrazowe (w surowym kodzie)
    if (MARKUP_EXT.has(ext)) lines.forEach((line, i) => {
      if (isIgnored(lines, i + 1)) return;
      if (ctaSingleRe.test(line) && /<(a|button|Link)\b|href=|onClick/i.test(line)) {
        report('BŁĄD', 'pusty-przycisk', file, i + 1, line, 'Jednowyrazowy przycisk („Więcej”, „Sprawdź”, „Odkryj”). Czasownik i to, co odbiorca dostaje.');
      }
    });
    if (exclaims.length > 1) report('UWAGA', 'wykrzykniki', file, exclaims[0], lines[exclaims[0] - 1], `Wykrzykniki w ${exclaims.length} miejscach (linie ${exclaims.slice(0, 6).join(', ')}). Najwyżej jeden na stronę.`);
    if (virtues.length >= 3) report('UWAGA', 'slowa-cnoty', file, virtues[0].n, lines[virtues[0].n - 1], `Słowa cnoty o sobie ${virtues.length} razy (${[...new Set(virtues.map((v) => v.p))].join(', ')}). Pokaż to faktem.`);
  }
}

// ---------- reguły całego projektu ----------

if (project.motion.length && !project.reducedMotion) {
  const f = project.motion[0];
  report('BŁĄD', 'brak-ograniczenia-ruchu', f.file, f.n, f.line, `Animacje (${project.motion.length} miejsc) bez obsługi prefers-reduced-motion. Dodaj regułę, która je wyłącza lub upraszcza.`);
}
if (project.reveal.length >= 3) {
  const f = project.reveal[0];
  report('UWAGA', 'efekty-przy-przewijaniu', f.file, f.n, f.line, `Efekt pojawiania się przy przewijaniu w ${project.reveal.length} miejscach. Jeden zaplanowany moment zamiast efektu na każdej sekcji.`);
}

// ---------- wynik ----------

// Wiele trafień jednej reguły w jednym pliku zbiera się w jedno zgłoszenie.
{
  const groups = new Map();
  for (const f of findings) {
    const k = f.file + '\0' + f.id;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(f);
  }
  findings.length = 0;
  for (const g of groups.values()) {
    if (g.length <= 2) { findings.push(...g); continue; }
    const lines = [...new Set(g.map((f) => f.line))].sort((a, b) => a - b);
    findings.push({ ...g[0], count: g.length, lines, hint: `${g[0].hint} (${g.length} razy, linie ${lines.slice(0, 8).join(', ')}${lines.length > 8 ? '…' : ''})` });
  }
}

const errors = findings.filter((f) => f.level === 'BŁĄD');
const warns = findings.filter((f) => f.level === 'UWAGA');
findings.sort((a, b) => (a.level === b.level ? a.file.localeCompare(b.file) || a.line - b.line : a.level === 'BŁĄD' ? -1 : 1));

if (asJson) {
  console.log(JSON.stringify({ pliki: targets.length, bledy: errors.length, uwagi: warns.length, zgloszenia: findings }, null, 2));
} else {
  console.log(`sprawdz-slop: ${targets.length} plików, błędy: ${errors.length}, uwagi: ${warns.length}\n`);
  for (const f of findings) {
    console.log(`${f.level.padEnd(5)} ${f.id}  ${f.file}:${f.line}`);
    console.log(`      ${f.text}`);
    console.log(`      → ${f.hint}\n`);
  }
  if (!findings.length) console.log('Brak zgłoszeń. Skrypt widzi tylko kod: obejrzyj jeszcze zrzuty (kontrola.md).');
}
process.exitCode = errors.length ? 1 : 0;
