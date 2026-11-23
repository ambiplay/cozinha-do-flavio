# Cozinha do Flavio offline, com Ajudante próprio

Date: 2026-11-23. Status: approved.

## Intent

Flavio wants to use the cooking course on his **Android phone, outside claude.ai and without internet**. Today the app runs as a claude.ai artifact. Outside it, the app already works in "local mode" (progress in localStorage), but four features vanish because they call Claude (`SAMPLE`):

1. **Tirar uma dúvida** (chat about a lesson or recipe, also mid-cook),
2. **Adaptar** a recipe (missing ingredient, other equipment),
3. **Pedir receita nova** (with what is at home),
4. **Perguntar o que deu errado** (diagnosis after rating a lesson "mais ou menos" or "deu errado").

He chose (2026-11-23) approach A: replace these with an **Ajudante** built into the app from the course's own knowledge, offline, and ship the app as an **installable app (PWA)** that works without internet after the first visit.

## Goals

- The app installs from a link on Android Chrome ("Adicionar à tela inicial"), opens full screen, and every screen works in airplane mode.
- The four features above have an offline replacement that always respects the food rules: no pork, base portion 3, home equipment only (fogão, forno, airfryer, micro-ondas, panelas, panela de pressão).
- Progress made in the claude.ai version can be carried over (export, then import).

## Non-goals

- No language model of any kind (no download of model weights, no API).
- The Ajudante does not invent new recipes. "Receita nova" suggests existing course recipes.
- No sync between devices or with claude.ai. The data lives on the phone.
- No iPhone-specific work (it will likely work, but only Android is tested).

## Anti-goals (failure even if it "works")

- The Ajudante suggests pork, an unknown technique, or a step a beginner can't follow.
- It answers confidently with something unrelated. When it doesn't find an answer, it must say so and point to where to look.
- The installed app needs internet for anything except the first install and updates.
- The claude.ai artifact version loses its Claude features.

## Constraints

- **One source file stays the truth:** `cozinha-do-flavio.html` (artifact fragment, no doctype/html/head/body). The installable version is generated from it by a build script. It is never hand-edited.
- **The content stays checkable:** `verificar-conteudo.mjs` extracts the `/*CONTEUDO-INI*/…/*CONTEUDO-FIM*/` block. The Ajudante's knowledge (below) lives in its own self-contained block, `/*AJUDANTE-INI*/…/*AJUDANTE-FIM*/`, and the verifier checks it too.
- **No frameworks, no npm dependencies.** Node (v26, already installed) runs the build and the verifier.
- **Fonts:** the page loads Figtree and Young Serif from Google Fonts. The installable build must self-host them (both are OFL) so the app looks the same offline. The artifact keeps its Google Fonts link.
- The design rules in `DESIGN.md` and `CLAUDE.md` apply (tomato marks the single next action, stove text ≥ 18px, no eyebrows, both dark blocks updated together).

## Approaches considered

- **A. Ajudante built from the course's own knowledge (chosen).** Instant, tiny, offline, can't break the food rules because everything it says was written and checked in advance. Can't chat freely or create recipes.
- **B. A small language model running on the phone (WebLLM etc.).** Free conversation, but a 1–2 GB download, slow on a phone, only recent phones, and it can suggest pork or unsafe steps to a beginner. Rejected.
- **C. Another company's AI over the internet.** Rejected: needs internet, which is the point of the request.

Delivery: an installable web app (PWA) hosted on a static address. A bare HTML file copied to the phone was rejected: Android opens local files clumsily, and the browser treats each file location as a separate place for saved data.

## Design

### 1. When to use Claude, when the Ajudante

`SAMPLE` present (inside claude.ai): the four features behave exactly as today.
`SAMPLE` absent (installed app, or any browser): the same buttons appear, with neutral labels, and open the Ajudante. Labels that say "Claude" switch by mode (e.g. "Perguntar ao Claude o que deu errado" → "O que deu errado?"). The local-mode notice changes from "a ajuda do Claude não está disponível" to a line saying the progress is saved on this phone.

### 2. The Ajudante's knowledge block (`/*AJUDANTE-INI*/`)

Hand-written data, Brazilian Portuguese, checked by the verifier:

- **`PERGUNTAS`**: common beginner questions with a short answer (≤ 4 sentences, "what to do now" first) and trigger words. Target 60–100 entries, covering heat ("o óleo está quente?"), timing, salt, burning, sticking, raw inside, food safety (chicken done, how long food keeps), equipment, measures ("o que é uma xícara?"). Each may link to the lesson that teaches it.
- **`TROCAS`**: ingredient substitutions. Each entry: ingredient (matched against recipe ingredient names), the replacement(s), quantity rule, and a note on how to use it. Only swaps a beginner can do with common Brazilian supermarket items. No pork anywhere.
- **`EQUIPAMENTO`**: conversions between home equipment where they are reliable (forno ↔ airfryer: temperature and time rule; panela comum ↔ panela de pressão for beans and tough meat; fogão ↔ micro-ondas only where safe). Each conversion states when it does *not* apply.
- **`SINONIMOS`**: word variants for matching ("frigideira"/"panela", "queimou"/"queimado"/"preto", "cru"/"mal passado"…).

### 3. Tirar uma dúvida (offline)

Same chat dialog as today. Each question is answered by searching, in this order of weight:
1. the current step (its text and done-sign `pronto`) when cooking,
2. the current recipe's lesson: `observar` and `erros`,
3. `PERGUNTAS`,
4. all techniques' definitions and all lessons' `observar`/`erros`.

Matching: lowercase, strip accents, drop stopwords, expand `SINONIMOS`, score word overlap (with a bonus for the current recipe's context). Show the best answer and up to two "Também pode ajudar" links. Under a threshold, answer honestly: "Não achei uma resposta para isso." plus the current step's done-sign and a link to the lesson. Every answer shows where it came from ("Da aula: Ovo cozido"). Conversations save to `conversas` as today.

### 4. Adaptar (offline)

Instead of free text, the dialog offers choices built from the recipe:
- **"Não tenho…"**: the recipe's ingredients that have an entry in `TROCAS`; picking one shows the replacement(s).
- **"Quero fazer na…"**: only the equipment conversions that apply to this recipe.

The result is saved as a new recipe in "Criadas" (origem "adaptada de …"), with the ingredient replaced (its note says how to use it) and, for equipment, temperatures/times rewritten by the rule. It must pass `validarReceita` before saving; if it doesn't, the option isn't offered. The original recipe never changes (same as today).

### 5. Receita nova → "O que dá para fazer com o que tenho"

Flavio types or taps what he has (chips of the most common course ingredients plus free text). The Ajudante ranks all course recipes (lessons' recipes and the book) by how many of their main ingredients he has, ignoring pantry basics (sal, óleo, água, açúcar, alho, cebola, pimenta-do-reino). It shows two groups: "Dá para fazer agora" (unlocked) and "Precisa aprender antes" (locked, with the lesson that unlocks it), each with what's missing. Nothing new is invented, so nothing is saved; tapping opens the recipe.

### 6. O que deu errado (offline)

After a "mais ou menos" / "deu errado" rating, "O que deu errado?" lists that lesson's `erros` as tappable symptoms (pre-selecting the ones whose words match his note). Picking one shows its fix and saves it as `diagnostico` (same field as today). A last option "Outra coisa" points to the lesson's `observar` list.

### 7. Installable app (PWA)

- **Build script** `montar-app.mjs` generates `app/` from the source file: `index.html` (doctype, head with meta viewport, theme-color, manifest link, self-hosted font CSS, then the fragment, then service-worker registration), `manifest.webmanifest` (name "Cozinha do Flavio", `display: standalone`, colours from DESIGN.md), `sw.js`, the two woff2 fonts, and PNG icons 192 and 512 (plus maskable) drawn from a simple mark in the app's style.
- **Service worker:** caches every file at install and serves cache-first. The cache name includes a build version, so a new deploy replaces the old cache on the next online visit.
- **Data safety:** call `navigator.storage.persist()` so Android doesn't clear the saved progress.
- **Export/import** in the settings area: "Salvar cópia do progresso" downloads a JSON file of all collections; "Carregar cópia" reads one back after a confirmation. It works in both versions, which is how the claude.ai progress gets to the phone. If the claude.ai page blocks file downloads, the export falls back to showing the text with a "Copiar" button, and the import accepts pasted text (builder's call).
- All paths in the generated app are relative, so it works under a sub-path such as `/cozinha-do-flavio-app/`.

### 8. Hosting

To be confirmed by Flavio (see "Open"). Default proposal: a separate **public** GitHub repository with only the generated `app/` (`cozinha-do-flavio-app`), served by GitHub Pages. The source repo stays private. Its content is the cooking course, with no personal data beyond the name Flavio.

### 9. Checks

- `verificar-conteudo.mjs` also checks the Ajudante block: no pork words anywhere (reusing `PORCO`), every `TROCAS` ingredient appears in at least one recipe, every linked lesson exists, every answer is non-empty and short.
- A small test script runs the matcher on a list of real questions with their expected answer, and checks every adapted recipe the Adaptar dialog can produce passes `validarReceita`.
- UI checks in headless Edge at 375px, as today. Offline check: serve `app/` locally, load once, then confirm it loads with the server stopped.
- Docs: update `CLAUDE.md`, `README.md`, `DESIGN.md` (new components), `PRODUCT.md` (offline use).

## Left to the builder

The exact matching scores and threshold; the wording of answers (plain, short, "você"); icon artwork within DESIGN.md; how the chips and choice lists look, following existing components.

## Decided

- Approved by Flavio on 2026-11-23. Hosting: a public GitHub Pages repo (`cozinha-do-flavio-app`) with only the generated app; the source repo stays private.
