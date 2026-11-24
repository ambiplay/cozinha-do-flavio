# Cozinha dinâmica — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Movimento igual ao da Central/Estudos e um Início com cartão de data animado, gráfico da semana e sequência em semanas.

**Architecture:** Tudo em `cozinha-do-flavio.html`. Contas de semana num bloco puro `/*SEMANA-INI*/…/*SEMANA-FIM*/` testado em Node (`testar-semana.mjs`). Movimento em CSS dentro de `prefers-reduced-motion: no-preference`, disparado pela classe `vin` que `mostrar()` põe no `#view` e tira depois de 900 ms (re-renderizações por `refresh()` não reanimam).

**Tech Stack:** HTML/CSS/JS puro; Node `node --test`; puppeteer-core + Edge para checar no navegador (script fora do repo).

**Spec:** `docs/superpowers/specs/2026-11-24-cozinha-dinamica-design.md`

## Global Constraints
- Visual da cozinha (variáveis `--verde`, `--tomate`, `--surface`…), nada de cor nova fixa.
- Toda animação só em `@media (prefers-reduced-motion:no-preference)`.
- Modo cozinhar (`body.cozinhando`) não recebe animação de entrada.
- Formato de cópia não muda; `lerCopia` continua aceitando cópias antigas.
- Datas `YYYY-MM-DD` locais (`hoje()`); contas de semana em UTC sobre essas strings, semana começa na segunda.
- Nomes novos não podem colidir com o script (o teste "script inteiro carrega" pega).

## Review Focus
1. Entrada antiga de `progresso` só com `data` (sem `datas`) → conta 1 prato naquele dia; ao registrar de novo, `datas` começa com a `data` antiga.
2. Virada de semana no domingo → segunda; virada de ano (semana que cruza 31/12) → colunas e sequência certas.
3. Semana atual vazia mas a anterior com pratos → sequência não zera até a semana acabar.
4. `refresh()` durante uso (marcar item da lista, favoritar) → nada reanima depois dos 900 ms.
5. Movimento reduzido ligado → nenhuma `animation` aplicada; números aparecem já no valor final.

---

### Task 1: Contas da semana + histórico de datas

**Files:** Modify `cozinha-do-flavio.html` (bloco novo após `/*LIVRO-FIM*/`; `avaliar()` ~linha 1185); Create `testar-semana.mjs`; Modify `publicar-app.mjs` (incluir o teste).

**Interfaces — Produces:**
- `diasCozinhados(progresso: {id:{data?,datas?}}) -> {[YYYY-MM-DD]: number}`
- `semanaAtual(contagem, hojeISO) -> Array<{dia:string, rotulo:"seg"|"ter"|"qua"|"qui"|"sex"|"sáb"|"dom", n:number, hoje:boolean}>` (7 itens, seg→dom)
- `sequenciaSemanas(contagem, hojeISO) -> number`
- `avaliar` grava `datas: [...(p.datas ?? (p.data?[p.data]:[])), hoje()].slice(-60)`

- [ ] Step 1: testes (`testar-semana.mjs`, extrai o bloco SEMANA):
  - `diasCozinhados({a:{datas:["2026-11-23","2026-11-24"]}, b:{data:"2026-11-24"}, c:{estado:"pulada"}})` → `{"2026-11-23":1,"2026-11-24":2}`
  - `semanaAtual({"2026-11-23":1,"2026-11-24":2}, "2026-11-24")` → 7 itens, `[0]` = `{dia:"2026-11-23",rotulo:"seg",n:1,hoje:false}`, `[1].n===2 && [1].hoje`, `[6].dia==="2026-11-29"`
  - domingo `"2026-11-29"` ainda é a mesma semana (`[0].dia==="2026-11-23"`); `"2026-12-31"` (qui) → `[0].dia==="2026-12-28"`, `[6].dia==="2027-01-03"`
  - `sequenciaSemanas({}, "2026-11-24")===0`; pratos nas semanas de 09/11, 16/11 e 23/11 → `3`; semana atual vazia + 16/11 e 09/11 → `2`; buraco (09/11 e 23/11, nada em 16/11) → `1`
- [ ] Step 2: rodar → FAIL (bloco não existe)
- [ ] Step 3: implementar o bloco e o `datas` em `avaliar`
- [ ] Step 4: `node --test testar-semana.mjs testar-ajudante.mjs testar-livro.mjs testar-receita-propria.mjs` → PASS
- [ ] Step 5: commit

### Task 2: Início vivo

**Files:** Modify `cozinha-do-flavio.html` (CSS; `V.inicio.update`).

**Interfaces — Consumes:** `diasCozinhados`, `semanaAtual`, `sequenciaSemanas`.

- [ ] Step 1: cartão de topo `.hero` no lugar do `<h1>`: linha `.sobre` com data por extenso em maiúsculas ("TERÇA, 24 DE NOVEMBRO", via `toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})`, sem "-feira"), `<h1 class="h-pag">${oi}! Vamos cozinhar?</h1>` e SVG `.panela` (panela, tampa, 3 fios de vapor `.vapor`, chama `.chama`), `aria-hidden`.
- [ ] Step 2: seção "Esta semana" (só quando há algum prato registrado na vida): `.week` com 7 colunas (`.b` altura proporcional ao maior dia, mínimo visível; hoje em `--tomate`; número em cima quando n>0; rótulo embaixo), total "N pratos esta semana"; semana vazia → "Nenhum prato registrado esta semana ainda."; sequência ≥2 → "N semanas seguidas cozinhando". `role="img"` + `aria-label` com o resumo.
- [ ] Step 3: checar no navegador: data aparece; colunas certas com progresso semeado (2 hoje, 1 segunda); sequência com semeadura de 3 semanas; usuário novo sem a seção; sem erros.
- [ ] Step 4: commit

### Task 3: Movimento

**Files:** Modify `cozinha-do-flavio.html` (CSS no `@media (prefers-reduced-motion:no-preference)` existente; `mostrar()`; função `contar(el)`).

- [ ] Step 1: CSS: `@keyframes vUp/vGrow/vRise/vPop/vFade/vToast` (mesmas curvas `cubic-bezier(.2,.8,.2,1)` dos outros apps); `#view.vin .view>*` com `vUp .4s` e atraso escalonado (2º +.04s … 7º+ .24s); `#view.vin .barra i` `vGrow .7s .2s`; `#view.vin .week .b` `vRise .55s .15s`; `.nav button[aria-current="page"] svg` e `.abas button[aria-selected="true"]` `vPop`; `dialog[open]` `vUp .24s`, `::backdrop` `vFade`; `.toast` `vToast`; panela: vapor sobe e some em loop (2.4s, defasado), chama tremula. Nada disso em `body.cozinhando`.
- [ ] Step 2: `mostrar()`: `el.classList.add("vin")` após montar, `setTimeout(()=>el.classList.remove("vin"),900)` (cancelando o anterior); se movimento não reduzido, `contar()` nos `.numeros b` (só números inteiros ≥2; "3 de 33" conta o primeiro número; 600 ms com `requestAnimationFrame`).
- [ ] Step 3: checar no navegador: com movimento, `#view` tem `vin` logo após trocar de tela e não tem depois de 1 s; marcar item em Compras depois disso não reaplica `vin`; com `prefers-reduced-motion: reduce` emulado, `getComputedStyle(... ).animationName==="none"` nos blocos e números no valor final; as 21+30 verificações antigas continuam passando; sem erros.
- [ ] Step 4: commit; publicar (app, push, claude.ai).
