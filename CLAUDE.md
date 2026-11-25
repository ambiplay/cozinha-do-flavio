# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

**Cozinha do Flavio**: a step-by-step cooking course app for one user (Flavio, a Brazilian beginner who has never cooked alone). The whole app is one file, `cozinha-do-flavio.html`, published as a private claude.ai artifact at https://claude.ai/artifact/UGZkCadv3AYCXj9rGknRyS with the runtime capabilities `db` and `sample`. The same file is also built into an installable offline app (PWA) at https://ambiplay.github.io/cozinha-do-flavio-app/ (public repo `ambiplay/cozinha-do-flavio-app`, generated files only). This source repo is private (`ambiplay/cozinha-do-flavio`). No package.json, no npm dependencies.

- The UI copy is Brazilian Portuguese. Talk to the user in Brazilian Portuguese too.
- The project docs (`PRODUCT.md`, `DESIGN.md`) are in English.
- Food rules apply to all content, including recipes Claude generates in the app: **no pork or pork products** (bacon, presunto, calabresa, banha, etc.), **base portion is 3**, and the equipment is fogão, forno, airfryer, micro-ondas, panelas and panela de pressão.

## Commands

```bash
node verificar-conteudo.mjs          # validates the course content and the Ajudante block; run before every publish
node --test testar-ajudante.mjs      # Ajudante tests (search, swaps, suggestions, progress copy, whole-script parse)
node --test testar-receita-propria.mjs  # parsing of user-typed recipes (the /*MINHA-INI*/ block)
node --test testar-livro.mjs            # recipe-book search (the /*LIVRO-INI*/ block)
node --test testar-semana.mjs           # week chart and weekly streak on Início (the /*SEMANA-INI*/ block)
node montar-app.mjs                  # builds the PWA into app/ (gitignored; never hand-edit app/)
node testar-app-offline.mjs          # real Edge via DevTools protocol: offline open, update, progress kept, fonts (needs Edge + Python); it closes Edge with Browser.close, never by killing it, because a killed Edge leaves ghost "Minha Cozinha" tabs in the Windows Alt+Tab
node publicar-app.mjs                # tests, builds and pushes app/ to ../cozinha-do-flavio-app (GitHub Pages)
```

To publish, call the Artifact tool with `file_path` = `cozinha-do-flavio.html`. From a new conversation, first read the artifact and then pass the URL above as `url`; publishing without the `url` creates a separate artifact. Omit `capabilities` so the existing `db` and `sample` are kept.

There is no test runner. UI checks are done in headless Edge (`"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --dump-dom` or `--screenshot`) against a wrapper page:

- The file has no doctype, html, head or body (they are added at publish time), so it needs a wrapper.
- Phone width (375px) needs an iframe inside a ≥500px window.
- Iframes share localStorage, so use one seeded iframe per capture and a new `--user-data-dir` each time.
- **The wrapper must not add its own CSS.** An injected `[hidden]{display:none}` once hid a real bug: a dead "Salvar" button in every info dialog.

## Architecture of `cozinha-do-flavio.html`

The file is CSS, then markup, then one classic `<script>` whose code is wrapped in an IIFE. Its functions are therefore not global and cannot be called from an outside script.

- **Course content** is a pure data block between `/*CONTEUDO-INI*/` and `/*CONTEUDO-FIM*/`. `verificar-conteudo.mjs` extracts and evaluates exactly that block, so it must stay self-contained.
  - Helpers: `I(q,u,item,obs)` for ingredients, `P(txt,fogo,timer,pronto)` for steps (fogo is `null|1|2|3`, timer is in seconds, `pronto` is the done-sign), `A(modulo,id,titulo,d)` for lessons, `R(id,titulo,d)` for book recipes.
  - Every step with heat (`fogo`) needs a `pronto` sign; a timed step without heat is a plain wait, and its finished-timer notice says "Pode seguir". Every book recipe carries its own `erros` (at least two) for "Deu problema?"; recipes without them show only the safety notes, never problems borrowed from other lessons. `verificar-conteudo.mjs` enforces both.
  - `U(id,titulo,d)` adds the 60 recipes of the "Livro de receitas do RU UFRN" to `RU` (ids `u-…`): always open (no `exige`), shown in the "RU UFRN" tab of Receitas grouped as pratos/lanches/doces, with the book's yield (`porcoes` 1–12), the page (`fonte.pag`) and their own `erros`. `inteira:true` (cakes, breads, popsicles, mug recipes) keeps the book's quantities and hides the portion buttons (`porcDe(r)`). Where the book leaves out a temperature, time or heat, the step fills it in and says "o livro não diz". Pork words are banned here too, so the book's "pimenta calabresa" is written "pimenta vermelha em flocos".
  - Collections: `TECNICAS`, `MODULOS` (11), `AULAS`, `LIVRO`. `escalar()` scales quantities into kitchen fractions.
  - Each step is a single action with its own heat level. Browning or searing is never `fogo` 1.
- **Unlock rules:**
  - A lesson teaches techniques (`ensina`), and a book recipe requires techniques (`exige`).
  - `tecnicasSabidas()` collects the techniques of lessons that are `feita` or `pulada`, and `aberta(r)` gates a recipe on that set.
  - Locks never block cooking: a locked recipe can still be cooked.
- **Data layer:**
  - The collections `progresso`, `receitas`, `favoritas`, `compras`, `conversas` and `config` are mirrored in `S[col][id]`.
  - All writes go through `put` and `del`. They update `S` synchronously, re-render, then persist to `window.claude` db, or to localStorage under `cozinha-local` in local mode, when not running inside claude.ai.
  - Other `LS` keys (all prefixed `cozinha-`): `cozinhando` (the cook in progress `CZ`, with timers that store an end time `fim`), `pendente` (a dish finished but not yet rated), `tema` and `aba`.
- **Views and actions:**
  - Each view is `V.<name>={mount,update}`. `go(view,arg)` drives hash routing (`#aula-<id>`, `#receita-<id>`, `#cozinhar`, …).
  - One delegated click listener dispatches `data-ac="x"` to `AC.x`.
  - There is a single shared `<dialog id="dlg">`, opened with `openDlg(title, html, onOk|null, okLabel, {calmo, nao})`. A dialog with no `onOk` shows only "Fechar".
- **Cooking mode (`V.cozinhar`):**
  - `tique()` runs every 500ms, compares the clock with each timer's `fim`, and updates every `[data-tfim]` element.
  - A finished timer becomes a tomato-coloured tile with the step's done-sign and +1/+3 min buttons. It shrinks to an outline pill once the user has moved past that step.
- **Ajudante** (offline help, used whenever `SAMPLE` is null): a self-contained block between `/*AJUDANTE-INI*/` and `/*AJUDANTE-FIM*/` with only data and pure functions, so `testar-ajudante.mjs` evaluates it in Node together with the content and validation blocks. Names in it must not collide with the app script (the parse test catches it).
  - `PERGUNTAS` (beginner Q&A, ≤ 4 sentences, optional `aula` link), `SINONIMOS`, `normalizar`/`montarBase`/`buscar` (word overlap weighted by rarity; says "Não achei" under the threshold instead of guessing).
  - `TROCAS` (ingredient swaps with gender `g` for article agreement in steps, `nao` = recipes where a swap doesn't apply) and `EQUIPAMENTO` (airfryer/pressure conversions, only for the recipe ids listed). `opcoesAdaptar` offers only swaps whose result passes `validarReceita(r, allTechniques)`. Adapted recipes keep `base` (original id) and `feito` (applied equipment).
  - `sugerir` ("O que dá pra fazer": existing recipes only, never invented), `diagnosticar` (orders a lesson's `erros` by the note), `lerCopia` (checks an imported progress copy).
  - UI entry points: `duvidaAj`, `adaptarAj`, `sugerirAj`, `diagAj`. Each Claude handler (`AC.duvida`, `AC.adaptar`, `AC["nova-receita"]`, `AC.diag`) starts with `if(!SAMPLE)return …Aj(d)`.
- **User recipes** ("Adicionar receita" on Receitas → Criadas): typed by the user from videos and sites, saved in `receitas` with id `m-…`, `origem:"sua"`, `link`, `porcoes`, `exige:[]`. The pure parsing lives between `/*MINHA-INI*/` and `/*MINHA-FIM*/` (`lerIngrediente`, `lerPasso`, `montarReceitaPropria`, `rpTextoIngrediente`, `rpLink`). The UI is `formReceitaPropria` + `AC["receita-propria"]` (no id = add, id = edit). Links are always rendered through `rpLink`, which keeps only http/https.
- **Recipe-book search:** the search box on Receitas filters user recipes, then the lessons' dishes (shown by dish name with the lesson title and an "aula" tag, opening the lesson; `linhaAulaBusca`), then `LIVRO` with locked ones included, with `filtrarReceitas(receitas,q)` from the `/*LIVRO-INI*/` block: name or ingredient, accent-insensitive, words under 3 letters ignored, a trailing "s" dropped; name matches come first. While a query is set, the tabs are hidden.
- **Sending text:** `enviarTexto(titulo,txt,oque)` uses `navigator.share`; where that is missing or refused (claude.ai), it opens a dialog with the text and a copy button. Used by "Enviar a lista" (Compras, items not yet bought) and "Enviar a receita" (recipe page: title, current portions, scaled ingredients, steps with done-signs, original link for user recipes).
- **Backup reminder:** in local mode only, Início shows a nudge with "Salvar cópia agora" when there is progress or a user recipe and no copy was ever exported, or the last one is over 14 days old (`lembreteCopia` in the Ajudante block; export date in `LS` key `copia`).
- **Início:** a green `.hero` card (date, greeting, SVG `PANELA` with rising steam and flickering flames), then the current card, then "Esta semana" (`blocoSemana`: dishes per day Mon–Sun from `diasCozinhados`, today in tomato, weekly streak from `sequenciaSemanas` shown from 2 weeks). `avaliar` appends the date to `progresso[id].datas` (last 60; old entries start from their `data`).
- **Motion:** same set as Central/Estudos (`vUp`, `vGrow`, `vRise`, `vPop`, `vFade`, `vToast`), all inside `prefers-reduced-motion: no-preference`. `mostrar()` adds `vin` to `#view` for 900 ms, so only a view change animates (re-renders from `refresh()` do not), and counts `.numeros b` up with `contar()`. Cooking mode gets no entrance animation.
- **Progress copy:** "Seu progresso" on Início. Export downloads a JSON file in the installed app; inside claude.ai downloads never work, so it shows the text to copy. Import replaces every collection after a confirm.
- **Installable app:** `montar-app.mjs` wraps the fragment with a head, swaps Google Fonts for `app-fontes/*.woff2`, writes `manifest.webmanifest` and a cache-first `sw.js` whose cache name is a hash of the sources (a new build replaces the old cache on the next online visit).
- **Claude features** (`SAMPLE`, only inside claude.ai):
  - Answering questions, adapting a recipe, generating a new recipe, diagnosing a failed dish.
  - Generated recipes must pass `validarReceita` (between `/*VALIDAR-INI*/` and `/*VALIDAR-FIM*/`), which rejects pork, unknown or not-yet-learned techniques, and incomplete recipes.

## Design system

`DESIGN.md` ("A Louça de Ágata", enamelware) is the source of truth for tokens, components and named rules. `.impeccable/design.json` is its generated sidecar. `PRODUCT.md` holds the product principles.

Rules that are easy to break:
- **Tomato** marks the single next action. **Flame** colour is only for the heat indicator.
- Nothing sits above a heading: no eyebrow labels. Context goes in a `.meta` line under the heading.
- Text read at the stove is at least 18px.
- Lines that must be seen use `--traco`. `--line` is for dividers only.
- Every colour token has a dark-theme twin. Change both dark blocks together.

When a component's behaviour changes, update its section in `DESIGN.md`. Critique snapshots from `/impeccable critique` live in `.impeccable/critique/`. The original spec and plan are in `docs/superpowers/`.
