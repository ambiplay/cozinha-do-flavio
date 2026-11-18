# Cozinha do Flavio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Um curso de cozinha em um arquivo HTML único, do zero até um almoço completo, com modo cozinhar, livro de receitas que se abre por técnica e o Claude como apoio.

**Architecture:** Um arquivo `cozinha-do-flavio.html` com CSS e um script IIFE embutidos. O conteúdo do curso é constante no código; o progresso fica no db do `window.claude`, com `localStorage` como modo local. Vistas `V.<nome> = {mount(el), update()}` trocadas por `go(v)`, e toda escrita por `put`/`del`, como no Estudos.

**Tech Stack:** HTML, CSS e JavaScript puros, sem build. Google Fonts. `window.claude` (db e respostas do Claude). Node só para o validador de conteúdo.

**Spec:** `docs/superpowers/specs/2026-11-16-cozinha-do-flavio-design.md`

## Global Constraints

- Um arquivo só: `cozinha-do-flavio.html`. CSS e JS embutidos, sem framework.
- Interface, identificadores e comentários em português do Brasil.
- Scripts externos só de CDNs aprovados; folhas de estilo só do Google Fonts.
- Carregar as skills `artifact-design` e `artifact-capabilities` antes de escrever o arquivo; a API do `window.claude` vem delas.
- Tema claro e escuro: tokens em `:root`, escuro repetido em `@media (prefers-color-scheme:dark){:root:not([data-theme="light"])}` e em `:root[data-theme="dark"]`.
- Contraste WCAG AA nos dois temas, alvos de toque de 44px, `prefers-reduced-motion` respeitado, sem rolagem horizontal a 320px.
- Sem carne de porco nem derivados em nenhuma aula, receita fixa ou pedido ao Claude (porco, bacon, linguiça de porco, presunto, calabresa, banha).
- Porção padrão 3, ajustável de 1 a 6.
- Visual: louça de ágata (branco esmaltado, filete duplo verde-garrafa, vermelho-tomate para ação). Fontes diferentes das do Estudos (Bricolage Grotesque, Atkinson Hyperlegible Next, Literata) e do Finanças (Barlow).
- `esc()` em todo valor do usuário ou do Claude colocado no HTML.
- Tudo que depende do Claude fica escondido quando ele não está disponível; o curso inteiro funciona sem ele.

## Review Focus

1. **Timer com a aba em segundo plano ou a tela apagada.** O timer deve terminar na hora certa: guardar o instante de término, nunca contar tiques. (Tarefa 4)
2. **Resposta do Claude fora do formato.** Uma receita criada com JSON inválido, campos faltando ou ingrediente de porco não entra no livro; aparece uma mensagem e nada quebra. (Tarefa 6)
3. **Quantidades ao mudar a porção.** 1 xícara para 3 pessoas vira "⅓ xíc" para 1 e "2 xíc" para 6; "a gosto" e itens sem quantidade não viram `NaN`. (Tarefa 2)
4. **Db indisponível ou falha ao salvar.** O app abre em modo local com aviso, e uma escrita que falha não perde o que está na tela. (Tarefa 1)
5. **Sair do modo cozinhar no meio.** Fechar e reabrir a receita volta ao passo em que estava, com os timers ativos preservados. (Tarefa 4)

---

### Task 1: Casca, dados e navegação

**Files:**
- Create: `cozinha-do-flavio.html`

**Interfaces:**
- Produces:
  - Utilitários: `$(sel,el)`, `$$(sel,el)`, `esc(s)`, `uid()`, `hoje()` → `"YYYY-MM-DD"`, `toast(msg,{undo})`, `openDlg(titulo,html,onOk,okLabel)`, `LS.get(k,padrao)` / `LS.set(k,v)` com prefixo `cozinha-`.
  - Dados: `COLS = ["progresso","receitas","favoritas","compras","conversas","config"]`, espelho `S[col][id]`, `initStore()`, `put(col,id,dados)`, `del(col,id)`, `modo` (`"claude"` ou `"local"`), `SAMPLE` (nulo sem o Claude).
  - Rotas: `V`, `go(v, arg)`, `refresh()`. Vistas: `inicio`, `curso`, `aula`, `receitas`, `receita`, `compras`, `tecnicas`, `cozinhar`.

- [ ] **Step 1:** Carregar `artifact-design`, `artifact-capabilities` e `impeccable`; fixar tokens de cor, fontes e o componente de fogo dentro da direção da seção 7 do spec.
- [ ] **Step 2:** Escrever a casca: cabeçalho, navegação (barra inferior abaixo de 860px), alternância de tema, área `#view`, toast e diálogo.
- [ ] **Step 3:** Escrever a camada de dados com o modo local sob a chave `cozinha-local` e o aviso de modo local.
- [ ] **Step 4:** Verificar abrindo o arquivo no navegador: as cinco seções trocam, o tema alterna e persiste, e um `put("config","geral",{porcoes:3})` sobrevive a recarregar.

### Task 2: Conteúdo dos módulos 0 a 5 e validador

**Files:**
- Modify: `cozinha-do-flavio.html` (bloco entre `/*CONTEUDO-INI*/` e `/*CONTEUDO-FIM*/`)
- Create: `verificar-conteudo.mjs`

**Interfaces:**
- Produces:
  - `TECNICAS = {id:{nome,def}}`.
  - `MODULOS = [{id:"m0".."m10", titulo, resumo, aulas:[idAula]}]` (os onze, com `aulas:[]` nos ainda não escritos).
  - `AULAS = {id:{id,modulo,titulo,ideia,observar:[texto],ensina:[idTecnica],receita:Receita,erros:[{problema,conserto}]}}`.
  - `Receita = {id,titulo,porcoes:3,minutos,ingredientes:[{q:número|null,u:texto,item,obs?}],utensilios:[texto],passos:[{txt,fogo:null|1|2|3,timer:segundos|null,pronto?:texto}],exige:[idTecnica]}`.
  - `LIVRO = [Receita]` (receitas fixas além das aulas).
  - `escalar(q,porcoes,base)` → texto (`"⅓"`, `"1½"`, `"2"`, `""` para `q` nulo).

- [ ] **Step 1:** Escrever `verificar-conteudo.mjs`: extrai o bloco de conteúdo do HTML e falha se alguma aula não tiver `ideia`, `observar`, `erros` ou passos; se um `ensina`/`exige` apontar para técnica inexistente; se `MODULOS` não tiver 11 itens; se aparecer `porco|bacon|presunto|calabresa|banha|lingui[cç]a` no texto; e se `escalar(1,1,3)!=="⅓"`, `escalar(1,6,3)!=="2"`, `escalar(1.5,3,3)!=="1½"` ou `escalar(null,6,3)!==""`.
- [ ] **Step 2:** Rodar `node verificar-conteudo.mjs`. Esperado: falha (conteúdo ainda não existe).
- [ ] **Step 3:** Escrever `TECNICAS`, `MODULOS`, `escalar` e as aulas dos módulos 0 a 5 conforme a tabela da seção 5 do spec, mais cerca de 12 receitas em `LIVRO` que só exijam técnicas desses módulos.
- [ ] **Step 4:** Rodar `node verificar-conteudo.mjs`. Esperado: `conteúdo ok` com a contagem de aulas e receitas.

### Task 3: Início, Curso e a aula

**Files:**
- Modify: `cozinha-do-flavio.html`

**Interfaces:**
- Consumes: `MODULOS`, `AULAS`, `S.progresso`, `put`, `go`.
- Produces: `estadoAula(id)` → `"nova"|"feita"|"repetir"|"pulada"`; `proximaAula()` → id ou `null`; `tecnicasSabidas()` → `Set` de ids (aulas `feita` ou `pulada`); `avaliar(idAula, nota, anotacao)` com `nota` em `"bom"|"medio"|"errado"`; `pular(idAula)`.
- Documento de progresso: `{estado, nota, anotacao, data, vezes}`.

- [ ] **Step 1:** `V.inicio`: próxima aula em destaque, contagem de técnicas e pratos, aulas para repetir.
- [ ] **Step 2:** `V.curso`: os onze módulos com progresso; módulos sem aulas escritas mostram "em breve".
- [ ] **Step 3:** `V.aula`: as cinco partes da anatomia, seletor de porção (1 a 6), botões "Cozinhar", "Pôr na lista de compras" e "Já sei fazer isso".
- [ ] **Step 4:** Verificar no navegador: avaliar "ficou bom" conclui e muda a próxima aula; "mais ou menos" põe a aula em repetir; pular libera a seguinte.

### Task 4: Modo cozinhar

**Files:**
- Modify: `cozinha-do-flavio.html`

**Interfaces:**
- Consumes: `Receita`, `escalar`, `avaliar`, `LS`.
- Produces: `cozinhar(receita, {aula})`; estado `CZ = {id, passo, porcoes, timers:[{rotulo, fim}]}` guardado em `LS` sob `cozinhando`.

- [ ] **Step 1:** Tela cheia com um passo por vez, ingredientes do passo, indicador de fogo e botões grandes de anterior e próximo.
- [ ] **Step 2:** Timers por instante de término (`fim` em milissegundos), com som e aviso na tela ao acabar, visíveis em qualquer passo; `navigator.wakeLock` quando existir, sem erro quando não existir.
- [ ] **Step 3:** Último passo leva a "Como ficou?" (aula) ou a "Fiz!" (receita do livro).
- [ ] **Step 4:** Verificar: iniciar um timer de 10s, trocar de aba, voltar depois de 15s e ver o timer encerrado; recarregar a página no passo 3 e reabrir no passo 3.

### Task 5: Receitas, Compras e Técnicas

**Files:**
- Modify: `cozinha-do-flavio.html`

**Interfaces:**
- Consumes: `LIVRO`, `S.receitas`, `S.favoritas`, `S.compras`, `tecnicasSabidas`.
- Produces: `aberta(receita)` → booleano; `faltam(receita)` → `[idAula]`; `paraCompras(receita, porcoes)`.
- Documento de compras: `{item, q, u, feito, origem}`.

- [ ] **Step 1:** `V.receitas` com abas Abertas, Fechadas, Criadas e Favoritas; receita fechada lista as aulas que faltam com atalho para cada uma.
- [ ] **Step 2:** `V.receita`: mesma leitura da aula, sem as partes de ensino.
- [ ] **Step 3:** `V.compras`: itens para riscar, item avulso, limpar riscados com desfazer; itens iguais da mesma unidade somam.
- [ ] **Step 4:** `V.tecnicas`: glossário com busca e tabela de medidas.
- [ ] **Step 5:** Verificar: concluir as aulas de uma receita fechada a faz aparecer em Abertas; pôr duas receitas com cebola na lista soma as cebolas.

### Task 6: O Claude dentro do app

**Files:**
- Modify: `cozinha-do-flavio.html`

**Interfaces:**
- Consumes: `SAMPLE`, `tecnicasSabidas`, `TECNICAS`, `put`.
- Produces: `REGRAS` (texto comum a todo pedido: português simples, nível do aluno, só técnicas concluídas, sem porco e derivados, segurança alimentar conservadora); `duvida(receita, passo, pergunta)`; `adaptar(receita, pedido)`; `receitaNova(pedido)`; `diagnostico(idAula)`; `validarReceita(obj)` → `Receita` ou `null`.

- [ ] **Step 1:** Escrever `validarReceita`: recusa objeto sem título, sem passos, com `fogo` fora de `null|1|2|3`, com `exige` fora de `tecnicasSabidas()` ou com palavra de porco.
- [ ] **Step 2:** Dúvida no passo (no modo cozinhar e na aula), com a conversa guardada em `conversas`.
- [ ] **Step 3:** Adaptar e receita nova, salvando em `receitas` só o que passar em `validarReceita`; oferta de receita nova ao concluir um módulo.
- [ ] **Step 4:** Diagnóstico a partir da anotação de "Como ficou?".
- [ ] **Step 5:** Verificar: com `SAMPLE` nulo nenhum botão do Claude aparece; `validarReceita` devolve `null` para `{}`, para uma receita com "bacon" e para uma com `exige` de técnica não concluída.

### Task 7: Publicar a primeira versão

- [ ] **Step 1:** Rodar `node verificar-conteudo.mjs`. Esperado: `conteúdo ok`.
- [ ] **Step 2:** Percorrer o app a 360px e a 1280px nos dois temas: sem rolagem horizontal, alvos de 44px, foco visível.
- [ ] **Step 3:** Publicar `cozinha-do-flavio.html` como artifact privado com as capacidades que a skill `artifact-capabilities` indicar e entregar o link.

### Task 8: Módulos 6 a 10 e o resto do livro

**Files:**
- Modify: `cozinha-do-flavio.html` (bloco de conteúdo)

- [ ] **Step 1:** Escrever as aulas dos módulos 6 a 10 conforme a tabela do spec e completar `LIVRO` até cerca de 25 receitas.
- [ ] **Step 2:** Rodar `node verificar-conteudo.mjs`. Esperado: `conteúdo ok`, onze módulos com aulas.
- [ ] **Step 3:** Republicar no mesmo artifact.
