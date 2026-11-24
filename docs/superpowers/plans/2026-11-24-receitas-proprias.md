# Receitas próprias — Implementation Plan

> Ported on 2026-11-24 from the generated app repo to `cozinha-do-flavio.html` here; file/line references below point at the generated `index.html`, and the tests now live in `testar-receita-propria.mjs`.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Formulário para adicionar e editar receitas próprias (de vídeos e sites) que funcionam como as demais.

**Architecture:** Tudo continua em `index.html` (app de arquivo único). As funções puras de leitura do formulário ficam num bloco marcado `/*MINHA-INI*/ … /*MINHA-FIM*/`, que um teste em Node extrai e avalia (mesmo padrão dos blocos `VALIDAR`/`AJUDANTE`). A interface usa `openDlg`, `put` e a coleção `receitas` existentes.

**Tech Stack:** HTML/JS puro, Node 26 (`node --test`) só para testes.

**Spec:** `docs/superpowers/specs/2026-11-24-receitas-proprias-design.md`

## Global Constraints
- Textos da interface em português do Brasil, no tom do app.
- Funciona sem Claude (`SAMPLE===null`) e sem internet.
- Receita salva: id `m-<uid>`, `origem:"sua"`, `link`, `porcoes`, `exige:[]`, `utensilios:[]`, `criada` ISO.
- Deve passar no filtro `inteira` da importação de cópia (título, ≥1 ingrediente, ≥2 passos com `txt`).
- Unidades permitidas em `u`: `"xíc"|"c. sopa"|"c. chá"|"g"|"ml"|"dente"|""`.
- Mudar `VERSAO` em `sw.js` a cada entrega, senão o app instalado continua servindo o `index.html` antigo do cache.

## Review Focus
1. Linhas em branco ou só com espaços nas caixas de ingredientes/passos → ignoradas, não viram item/passo vazio.
2. Texto colado de site com marcadores ("- ", "• ", "1. ", "2)") → marcador removido do começo da linha.
3. Frações e decimais com vírgula ("1/2", "1 1/2", "0,5", "½") → quantidade numérica correta.
4. Link sem `http(s)://` ou com `javascript:` → guardado só se for http/https (prefixa `https://` quando não tem esquema); nunca vira `href` perigoso.
5. Editar uma receita favoritada ou com progresso → mantém o mesmo id, então favorita e histórico continuam.

---

### Task 1: Funções de leitura (bloco MINHA)

**Files:**
- Modify: `index.html` (novo bloco logo após `/*VALIDAR-FIM*/`, linha ~1728)
- Create: `tests/receita-propria.test.mjs`

**Interfaces:**
- Produces:
  - `lerIngrediente(linha: string) -> {q:number|null, u:string, item:string} | null` (null para linha vazia)
  - `lerPasso(linha: string) -> {txt:string, fogo:1|2|3|null, timer:number|null} | null` (timer em segundos)
  - `montarReceitaPropria(campos: {titulo, minutos, porcoes, ingredientes, passos, link}) -> {ok:true, receita} | {ok:false, erro:string}` — `ingredientes`/`passos` são o texto das caixas; `receita` ainda sem `id`/`criada`.

- [ ] **Step 1: Write the failing test** — `tests/receita-propria.test.mjs` lê `index.html`, extrai o texto entre `/*MINHA-INI*/` e `/*MINHA-FIM*/`, avalia com `new Function(bloco + "; return {lerIngrediente,lerPasso,montarReceitaPropria}")()` e testa com `node:test`/`assert`:

```js
deepEqual(lerIngrediente("500 g de peito de frango"), {q:500,u:"g",item:"peito de frango"});
deepEqual(lerIngrediente("1 kg de batata"), {q:1000,u:"g",item:"batata"});
deepEqual(lerIngrediente("2 xícaras (chá) de arroz"), {q:2,u:"xíc",item:"arroz"});
deepEqual(lerIngrediente("1/2 colher de sopa de sal"), {q:0.5,u:"c. sopa",item:"sal"});
deepEqual(lerIngrediente("1 1/2 colher (chá) de açúcar"), {q:1.5,u:"c. chá",item:"açúcar"});
deepEqual(lerIngrediente("0,5 litro de leite"), {q:500,u:"ml",item:"leite"});
deepEqual(lerIngrediente("½ xícara de óleo"), {q:0.5,u:"xíc",item:"óleo"});
deepEqual(lerIngrediente("3 dentes de alho"), {q:3,u:"dente",item:"alho"});
deepEqual(lerIngrediente("2 ovos"), {q:2,u:"",item:"ovos"});
deepEqual(lerIngrediente("- Sal a gosto"), {q:null,u:"",item:"Sal a gosto"});
equal(lerIngrediente("   "), null);
deepEqual(lerPasso("2. Doure o frango em fogo médio por 8 minutos."), {txt:"Doure o frango em fogo médio por 8 minutos.",fogo:2,timer:480});
equal(lerPasso("Asse por 1 hora e 10 min").timer, 4200);
equal(lerPasso("Deixe 40 segundos").timer, 40);
equal(lerPasso("• Corte a cebola").timer, null);
equal(lerPasso("Corte a cebola").txt, "Corte a cebola");
equal(lerPasso("Fogo alto até ferver").fogo, 3);
// montarReceitaPropria
const base={titulo:"Frango xadrez",minutos:"40",porcoes:"4",ingredientes:"500 g de frango\n\n1 pimentão",passos:"Corte\nDoure 8 min",link:"youtube.com/watch?v=x"};
const r=montarReceitaPropria(base);
equal(r.ok,true); equal(r.receita.ingredientes.length,2); equal(r.receita.passos.length,2);
equal(r.receita.porcoes,4); equal(r.receita.minutos,40); equal(r.receita.link,"https://youtube.com/watch?v=x");
equal(r.receita.origem,"sua"); deepEqual(r.receita.exige,[]);
equal(montarReceitaPropria({...base,link:"javascript:alert(1)"}).receita.link,"");
equal(montarReceitaPropria({...base,titulo:" "}).erro,"Dê um nome para a receita.");
equal(montarReceitaPropria({...base,ingredientes:""}).erro,"Escreva pelo menos um ingrediente.");
equal(montarReceitaPropria({...base,passos:"Só um"}).erro,"Escreva pelo menos dois passos, um por linha.");
// minutos vazio: soma dos timers ou 30
equal(montarReceitaPropria({...base,minutos:""}).receita.minutos,30);
```

- [ ] **Step 2: Run test to verify it fails**
Run: `node --test tests/`  Expected: FAIL (bloco `MINHA` não encontrado).

- [ ] **Step 3: Implement the three functions in the `MINHA` block**
Regras fixas: remover marcador inicial `^\s*(?:[-•*–]|\d+[.)])\s+`; quantidade aceita inteiro, decimal com vírgula, `a/b`, `n a/b`, `½ ¼ ¾`; unidades mapeadas (`g|grama(s)`→g, `kg|quilo(s)`→g×1000, `ml`→ml, `l|litro(s)`→ml×1000, `xíc|xícara(s)` (+ `(chá)` opcional)→xíc, `colher(es) de sopa|(sopa)`→c. sopa, `colher(es) de chá|(chá)`→c. chá, `dente(s)`→dente); depois da unidade, tirar `de ` inicial do item; sem unidade conhecida, `u:""`. Timer: somar `N hora(s)|h`, `N minuto(s)|min`, `N segundo(s)|s` presentes no passo. Fogo: `fogo baixo|brando`→1, `médio`→2, `alto`→3. Limites: título 80, item 120, passo 400, até 40 ingredientes e 30 passos, porções 1–12 (padrão 3), minutos 1–600 (vazio → soma dos timers em min arredondada, ou 30). Link: aparar; sem esquema → prefixar `https://`; só aceitar se `new URL()` der protocolo http/https, senão `""`.

- [ ] **Step 4: Run test to verify it passes**
Run: `node --test tests/`  Expected: PASS.

- [ ] **Step 5: Commit**
`git add index.html tests/receita-propria.test.mjs && git commit -m "Lê ingredientes e passos digitados para receitas próprias"`

---

### Task 2: Formulário, página e lista

**Files:**
- Modify: `index.html` — `V.receitas.update` aba "criadas" (~1388), `linhaReceita` (~1376), `V.receita.update` (~1403–1414), novas ações perto de `AC["nova-receita"]` (~2057); CSS para o formulário só se o existente (`.campo`, `.inp`) não bastar.
- Modify: `sw.js` — nova `VERSAO` (ex.: `"cozinha-" + 10 hex aleatórios`).

**Interfaces:**
- Consumes: `montarReceitaPropria` (Task 1), `openDlg`, `put`, `uid`, `toast`, `go`, `esc`.
- Produces: `AC["receita-propria"](d)` — sem `d.id` cria, com `d.id` edita; `formReceitaPropria(r?) -> string` (HTML do formulário, preenchido quando `r` vem).

- [ ] **Step 1: Formulário** — `formReceitaPropria(r)` com campos `#rp-titulo`, `#rp-min` (number), `#rp-porc` (number, padrão 3), `#rp-ing` (textarea, rótulo "Ingredientes (um por linha)"), `#rp-pas` (textarea, "Modo de fazer (um por linha)"), `#rp-link` ("Link do vídeo ou site (opcional)"), e `<p class="nota" id="rp-erro" role="alert">`. Ao editar, preencher as caixas com os ingredientes remontados (`[q,un(u,q),item]` como em `ctxReceita`) e passos `txt` um por linha.
- [ ] **Step 2: Salvar** — `AC["receita-propria"]` abre `openDlg(d.id?"Editar receita":"Adicionar receita", formReceitaPropria(r), onOk, "Salvar")`. `onOk`: chama `montarReceitaPropria`; se `!ok`, escreve `erro` em `#rp-erro` e retorna `false` (diálogo fica aberto). Se ok: id = `d.id` ou `"m-"+uid()`; `criada` mantida na edição; `put("receitas", id, {...receita, id, criada})`; toast "Receita salva: <título>." com ação "Abrir"; na criação, mudar `RC.aba` para "criadas".
- [ ] **Step 3: Aba Criadas** — botão `btn acao` "Adicionar receita" (`data-ac="receita-propria"`) sempre visível; o botão do Claude vira `btn soft` ao lado. Texto vazio: "Adicione receitas que você viu em vídeos e sites. Elas ficam aqui, com timer e lista de compras."
- [ ] **Step 4: Etiqueta e página** — em `linhaReceita`, `origem==="sua"` → etiqueta "minha". Em `V.receita.update`, quando `origem==="sua"`: meta "Sua receita" + (se `link`) `<a href="${esc(link)}" target="_blank" rel="noopener">Ver a receita original</a>`; esconder "Adaptar"; botão `btn contorno` "Editar" (`data-ac="receita-propria" data-id`) antes de "Apagar". Demais receitas criadas mantêm "Criada pelo Claude".
- [ ] **Step 5: Versão do cache** — trocar `VERSAO` em `sw.js`.
- [ ] **Step 6: Verificar no navegador** — servir a pasta (`npx serve .` ou `python -m http.server`), abrir, e conferir: criar receita com o exemplo do Task 1; abrir; mudar porções (500 g → escala); "Pôr na lista de compras"; "Cozinhar agora" mostra timer de 8 min no passo 2; favoritar; Editar mantém favorita; erro com 1 passo mantém o diálogo aberto; Apagar + desfazer. `node --test tests/` continua PASS.
- [ ] **Step 7: Commit**
`git add index.html sw.js && git commit -m "Adiciona receitas próprias pelo formulário"`
