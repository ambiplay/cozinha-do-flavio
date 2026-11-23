# Cozinha offline com Ajudante — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make Cozinha do Flavio work installed on Android without internet, with an offline "Ajudante" replacing the four Claude features when Claude isn't available.

**Architecture:** The Ajudante is a self-contained block (`/*AJUDANTE-INI*/…/*AJUDANTE-FIM*/`) of data plus pure functions inside `cozinha-do-flavio.html`, testable from Node the same way `verificar-conteudo.mjs` evaluates the content block. The UI picks Claude when `SAMPLE` exists, otherwise the Ajudante. A build script turns the artifact fragment into an installable PWA in `app/`, published to a public GitHub Pages repo.

**Tech Stack:** Plain HTML/CSS/JS (no deps), Node 26 (`node:test`, `node:assert`) for build and tests, headless Edge for UI checks, Python `http.server` for the offline check, `gh` CLI for the Pages repo.

**Spec:** `docs/superpowers/specs/2026-11-23-cozinha-offline-ajudante-design.md`

## Global Constraints

- Source of truth stays `cozinha-do-flavio.html` (fragment, no doctype/html/head/body). `app/` is generated, never hand-edited.
- No npm dependencies, no framework, no language model, no network calls from the Ajudante.
- Food rules: no pork (the `PORCO` regex at `cozinha-do-flavio.html:1681` is the test), base portion 3, equipment only fogão, forno, airfryer, micro-ondas, panelas, panela de pressão.
- UI copy in Brazilian Portuguese, "você", short sentences. Ajudante answers ≤ 4 sentences, "what to do now" first.
- DESIGN.md rules: tomato = single next action; stove text ≥ 18px; no eyebrow labels; `--traco` for must-see lines; both dark blocks updated together.
- When `SAMPLE` exists, the four Claude features behave exactly as today.
- All paths in `app/` are relative (served under `/cozinha-do-flavio-app/`).
- Never commit `app/` into the private source repo's history as hand-made content; it is a build output (add to `.gitignore`).

## Review Focus

1. A question with no good match (e.g. "qual a capital da França?") → honest "Não achei…" answer, never an unrelated confident one. Test in Task 1.
2. Accents, capitals and typos in questions ("OLEO ta quente??") → same answer as the clean form. Test in Task 1.
3. Adapting a recipe that is still locked, or one already adapted → still works (validation must not depend on what Flavio has learned). Test in Task 3.
4. Importing a broken, empty or foreign JSON file → nothing is overwritten, a clear message shows. Test in Task 6.
5. A new deploy while the old version is cached → the phone gets the new version after one online open, and saved progress survives. Checked in Task 7.

---

### Task 1: Ajudante block and the search engine

**Files:**
- Modify: `cozinha-do-flavio.html` (insert the block right after `/*VALIDAR-FIM*/`, before `async function criarReceita`)
- Create: `testar-ajudante.mjs`
- Modify: `verificar-conteudo.mjs` (check the new block)

**Interfaces:**
- Produces, all inside the block, pure (no DOM, no `S`, no `window`):
  - `normalizar(txt: string) -> string[]` — lowercase, strip accents (NFD + remove `\p{M}`), drop punctuation and the stopword list, expand `SINONIMOS` to a canonical word.
  - `montarBase(TECNICAS, AULAS, LIVRO) -> Entrada[]` where `Entrada = {texto, resposta, fonte: {tipo:"aula"|"tecnica"|"pergunta", id, titulo}, palavras: string[]}`; includes every `PERGUNTAS` item, each technique `def`, each lesson's `observar` items and `erros` (`problema` → `conserto`).
  - `buscar(pergunta: string, base: Entrada[], ctx?: {receitaId?, aulaId?, passo?: {txt, pronto}}) -> {achou: boolean, principal: Entrada|null, extras: Entrada[] (≤2)}`. Score = shared canonical words weighted by rarity (IDF over the base); ×1.5 when the entry's `fonte.id` is the current lesson; the current step (`ctx.passo`) is added as a temporary entry. `achou` is false under the threshold (builder tunes; the tests below fix the behavior).
  - Constants `PERGUNTAS: {p: string, r: string, palavras?: string[], aula?: string}[]`, `SINONIMOS: {[variante]: canonica}` (start with a few entries; Task 2 fills them).
- The test harness `carregarAjudante()` in `testar-ajudante.mjs` evaluates the CONTEUDO block + VALIDAR block (with `tecnicasSabidas` stubbed) + AJUDANTE block via `new Function` and returns all named exports. Later tasks reuse it.

- [ ] **Step 1: Write failing tests** in `testar-ajudante.mjs` (`node:test`):
  - `normalizar("Ó ÓLEO tá quente??")` deep-equals `normalizar("o oleo esta quente")`.
  - `buscar("a casca do ovo rachou", base, {aulaId:"ovo-cozido"})` → `achou` true and `principal.fonte.id === "ovo-cozido"`.
  - `buscar("qual a capital da França?", base)` → `achou === false`.
  - `buscar("", base)` → `achou === false`, no throw.
  - With `ctx.passo = {txt:"Doure o alho em fogo baixo", pronto:"alho dourado claro"}`, `buscar("quando paro o alho?", base, ctx)` → principal text includes "dourado claro".
- [ ] **Step 2:** `node --test testar-ajudante.mjs` → FAIL (block not found).
- [ ] **Step 3:** Implement the block with the interfaces above.
- [ ] **Step 4:** Extend `verificar-conteudo.mjs`: block exists and evaluates; no `PORCO` match anywhere in its JSON; every `PERGUNTAS[i].aula` exists in `AULAS`; every `r` is non-empty and ≤ 4 sentences.
- [ ] **Step 5:** `node --test testar-ajudante.mjs && node verificar-conteudo.mjs` → PASS / OK.
- [ ] **Step 6:** Commit `feat: bloco do Ajudante com busca offline`.

### Task 2: Ajudante's knowledge — PERGUNTAS and SINONIMOS

**Files:** Modify the AJUDANTE block; Modify `testar-ajudante.mjs`.

**Interfaces:** Consumes `buscar`, `montarBase`. Produces filled `PERGUNTAS` (60–100) and `SINONIMOS`.

- [ ] **Step 1: Write the failing table test** `perguntas reais`: an array of ≥ 30 `[pergunta, idOuTrechoEsperado]` in Flavio's likely words, covering heat ("como sei que o óleo está quente"), sticking ("grudou tudo na panela"), raw inside ("frango cru por dentro"), salt ("ficou salgado demais"), burning ("o alho queimou"), food safety ("quanto tempo dura na geladeira", "como sei que o frango está cozido"), measures ("quanto é uma xícara"), equipment ("posso usar a panela de pressão"), rice ("arroz empapado"), beans, pasta water. Each must return `achou` and a principal whose `fonte.id` or text matches.
- [ ] **Step 2:** Run → FAIL on missing entries.
- [ ] **Step 3:** Write the entries (topics from the spec §2; link `aula` when a lesson teaches it) and synonyms until the table passes. Do not tune by special-casing test strings.
- [ ] **Step 4:** `node --test testar-ajudante.mjs && node verificar-conteudo.mjs` → PASS.
- [ ] **Step 5:** Commit `feat: perguntas e sinônimos do Ajudante`.

### Task 3: Adaptar — TROCAS, EQUIPAMENTO and `adaptarReceita`

**Files:** Modify the AJUDANTE block; Modify the VALIDAR block (`validarReceita` signature); Modify `testar-ajudante.mjs`, `verificar-conteudo.mjs`.

**Interfaces:**
- Change `validarReceita(o)` to `validarReceita(o, sab = tecnicasSabidas())`. Existing callers unchanged.
- Produces:
  - `TROCAS: {item: RegExp-source string, por: string, regra: string, obs: string}[]` — `item` matched against ingredient names; `regra` one of `"mesma"` (same quantity) or a factor like `"x0.5"`.
  - `EQUIPAMENTO: {de: "forno"|"panela"|"fogão", para: "airfryer"|"panela de pressão"|"micro-ondas", quando: RegExp-source (step text that qualifies), temp?: (c:number)=>number, tempo: (s:number)=>number, nao: string}[]`. Forno→airfryer: −20 °C, time ×0.8. Panela→pressão only for feijão and carne de panela entries.
  - `opcoesAdaptar(receita) -> {trocas: {indice:number, troca}[], equipamentos: equipamento[]}` — only options whose result passes validation.
  - `adaptarReceita(receita, escolha: {tipo:"troca", indice, troca} | {tipo:"equipamento", equipamento}) -> objeto de receita` (not yet validated; same shape as the LIVRO entries, `exige` copied).
- The app validates with `validarReceita(r, new Set(Object.keys(TECNICAS)))` so locked recipes can be adapted (Review Focus 3).

- [ ] **Step 1: Failing tests:** for every recipe in AULAS+LIVRO, every option from `opcoesAdaptar` gives a recipe that passes `validarReceita(r, todas)`; a recipe with "creme de leite" offers a swap; forno→airfryer turns "200 graus" into "180 graus" and a 1500 s timer into 1200 s; adapting an already adapted recipe works; no `TROCAS.por` matches `PORCO`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement and write the data (beginner swaps with common Brazilian supermarket items).
- [ ] **Step 4:** Verifier: every `TROCAS.item` matches at least one ingredient in the course. Run tests + verifier → PASS.
- [ ] **Step 5:** Commit `feat: adaptar receitas offline`.

### Task 4: "O que dá pra fazer" and "O que deu errado" logic

**Files:** Modify the AJUDANTE block; Modify `testar-ajudante.mjs`.

**Interfaces:**
- `BASICOS = ["sal","óleo","azeite","água","açúcar","alho","cebola","pimenta-do-reino"]` (normalized compare).
- `sugerir(tenho: string[], receitas: Receita[], sab: Set<string>) -> {agora: Sug[], depois: Sug[]}` where `Sug = {id, titulo, faltam: string[], cobertura: number, aprender?: string[] (technique ids missing)}`; a recipe is listed only if `cobertura ≥ 0.5` of its non-basic ingredients; sorted by `cobertura` desc then fewer `faltam`.
- `INGREDIENTES_COMUNS(receitas) -> string[]` — 16 most frequent non-basic ingredients, for chips.
- `diagnosticar(anotacao: string, erros: {problema, conserto}[]) -> number[]` — indices of `erros` whose words match the note, best first.

- [ ] **Step 1: Failing tests:** `sugerir(["ovos"], …)` puts the boiled-egg lesson recipe in `agora` when `sab` has its techniques and in `depois` with `aprender` when not; `sugerir([], …)` returns empty groups; free text "Frango, batata" splits on commas/"e"; `diagnosticar("rachou a casca", AULAS["ovo-cozido"].erros)[0] === 0`; `diagnosticar("", erros)` → `[]`.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: sugestões e diagnóstico offline`.

### Task 5: Wire the Ajudante into the UI

**Files:** Modify `cozinha-do-flavio.html` (lines ~1135, 1163, 1330–1336, 1363–1364, 1386, 1600, 1720–1760; CSS for chips/choice lists following existing `.btn soft`, `.chat`, `.bolha`); Modify `DESIGN.md`.

**Interfaces:** Consumes everything from Tasks 1–4. `const BASE=montarBase(TECNICAS,AULAS,LIVRO)` built once.

- [ ] **Step 1:** Make each feature branch on `SAMPLE`:
  - `AC.duvida`: without `SAMPLE`, answers via `buscar` with `ctx` (current lesson, current step in cooking mode); bubble shows the answer, a "Da aula: …" line that opens the lesson, and up to 2 "Também pode ajudar" links. Saves to `conversas` as today.
  - `AC.adaptar`: without `SAMPLE`, dialog lists "Não tenho…" and "Quero fazer na…" from `opcoesAdaptar`; picking saves with `put("receitas", "g-"+uid(), {...r, id, criada, origem:"adaptada de "+titulo})`. Hide the button when there are no options.
  - `AC["nova-receita"]`: without `SAMPLE`, label "O que dá pra fazer com o que tenho"; chips from `INGREDIENTES_COMUNS` + text field; result lists the two groups with what's missing; tapping opens `go("receita", id)`.
  - `AC.diag`: without `SAMPLE`, label "O que deu errado?"; dialog lists `erros` (pre-ordered by `diagnosticar`) plus "Outra coisa"; picking saves `diagnostico` = the `conserto`.
  - Local-mode notice (line 1135) → "Seu progresso fica salvo neste celular." Empty-state copy at 1364 updated for both modes.
- [ ] **Step 2:** Headless Edge at 375px (wrapper per CLAUDE.md, no injected CSS, new `--user-data-dir`): screenshot each of the four dialogs in light and dark; dump DOM and confirm no "Claude" text appears when `window.claude` is absent.
- [ ] **Step 3:** `node --test testar-ajudante.mjs && node verificar-conteudo.mjs` → PASS.
- [ ] **Step 4:** Update DESIGN.md (Ajudante answer bubble with source line, choice lists, ingredient chips). Commit `feat: Ajudante na interface quando o Claude não está disponível`.

### Task 6: Export / import of progress

**Files:** Modify `cozinha-do-flavio.html` (a "Seu progresso" section at the end of `V.inicio`; `AC.exportar`, `AC.importar`; `navigator.storage.persist()` call in `initStore` local branch); Modify `testar-ajudante.mjs` only if the parser is put in a pure block.

**Interfaces:**
- File format: `{app:"cozinha-do-flavio", versao:1, exportado: ISO date, dados:{progresso, receitas, favoritas, compras, conversas, config}}`.
- `lerCopia(txt: string) -> {ok:true, dados} | {ok:false, motivo: string}` (pure, inside the AJUDANTE block so it's testable).
- Import writes each doc through `put` (works in both modes) after an `openDlg` confirmation that says how many lessons/recipes will be loaded.

- [ ] **Step 1: Failing tests** for `lerCopia`: valid file → ok; `""`, `"{"`, `"[]"`, `{app:"outro"}`, missing `dados` → `ok:false` with a Portuguese `motivo` (Review Focus 4).
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement `lerCopia`, then the UI: export via Blob + `<a download>`; if that throws or the page is sandboxed (artifact), show the JSON in a dialog with "Copiar". Import via `<input type=file>` plus a "Colar texto" fallback.
- [ ] **Step 4:** Tests PASS; headless check of the section at 375px. Commit `feat: salvar e carregar cópia do progresso`.

### Task 7: Build the installable app

**Files:** Create `montar-app.mjs`; Create `app-fontes/` (committed: `figtree.woff2` variable or 400–800, `young-serif.woff2`, `icone.svg`); Modify `.gitignore` (add `app/`).

**Interfaces:** `node montar-app.mjs` → writes `app/index.html`, `app/manifest.webmanifest`, `app/sw.js`, `app/fontes/*.woff2`, `app/icone-192.png`, `app/icone-512.png`, `app/icone-maskable-512.png`. Build version = short hash of the source file contents, used in `sw.js` cache name.

- [ ] **Step 1:** Download the two fonts once from Google Fonts (Latin subset woff2) into `app-fontes/`; draw `icone.svg` (DESIGN.md colours); render PNGs with headless Edge `--screenshot --window-size=512,512`.
- [ ] **Step 2:** Implement `montar-app.mjs`: wrap the fragment in `<!doctype html><html lang="pt-BR"><head>` (charset, viewport, `theme-color` from DESIGN.md, manifest link, `@font-face` for the local fonts) and remove the Google Fonts `<link>`s; manifest `{name:"Cozinha do Flavio", short_name:"Cozinha", start_url:"./", scope:"./", display:"standalone", background_color, theme_color, icons}`; `sw.js` precaches every file, cache-first, deletes old caches on `activate`, `skipWaiting` + `clients.claim`; registration script appended before `</body>`.
- [ ] **Step 3: Offline check:** `node montar-app.mjs`, serve with `python -m http.server 8765 -d app`, open in headless Edge with a fixed `--user-data-dir`, wait for the SW; stop the server; open again with the same profile → page renders (dump DOM shows the home heading). Then change the source, rebuild, serve, open twice → new version shows and a seeded `cozinha-local` value survives (Review Focus 5).
- [ ] **Step 4:** `node --test testar-ajudante.mjs && node verificar-conteudo.mjs` PASS. Commit `feat: app instalável offline`.

### Task 8: Publish and document

**Files:** Modify `CLAUDE.md`, `README.md`, `PRODUCT.md`; publish the artifact.

- [ ] **Step 1:** Create the public repo `cozinha-do-flavio-app` with `gh` from a fresh folder containing a copy of `app/` (plus a one-line README), push, enable Pages from `main` root (`gh api -X POST repos/ambiplay/cozinha-do-flavio-app/pages -f source[branch]=main -f source[path]=/`). Record a `publicar-app.mjs` or a documented command sequence for later updates.
- [ ] **Step 2:** Open `https://ambiplay.github.io/cozinha-do-flavio-app/` headless → renders; manifest and SW load (no 404s).
- [ ] **Step 3:** Republish the artifact (read it first, pass the URL, omit `capabilities`) so the claude.ai version gets export/import and the changed labels.
- [ ] **Step 4:** Docs: CLAUDE.md (Ajudante block, tests, build, Pages repo, fix "no git repo"), README (how to install on Android, how to move progress), PRODUCT.md (offline use). Commit `docs: app offline e Ajudante` and push the source repo.
