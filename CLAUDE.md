# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

**Cozinha do Flavio**: a step-by-step cooking course app for one user (Flavio, a Brazilian beginner who has never cooked alone). The whole app is one file, `cozinha-do-flavio.html`, published as a private claude.ai artifact at https://claude.ai/artifact/UGZkCadv3AYCXj9rGknRyS with the runtime capabilities `db` and `sample`. There is no build step, no package.json and no git repo.

- The UI copy is Brazilian Portuguese. Talk to the user in Brazilian Portuguese too.
- The project docs (`PRODUCT.md`, `DESIGN.md`) are in English.
- Food rules apply to all content, including recipes Claude generates in the app: **no pork or pork products** (bacon, presunto, calabresa, banha, etc.), **base portion is 3**, and the equipment is fogão, forno, airfryer, micro-ondas, panelas and panela de pressão.

## Commands

```bash
node verificar-conteudo.mjs   # validates the course content block; run before every publish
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
