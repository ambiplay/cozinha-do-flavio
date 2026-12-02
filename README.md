# Minha Cozinha

Curso de cozinha passo a passo para quem nunca cozinhou sozinho, feito como app de celular que **funciona sem internet**. São 11 módulos e 33 aulas: cada aula ensina uma técnica com um prato de verdade, e cada técnica concluída libera receitas num livro de 24 receitas.

**Demo:** https://ambiplay.github.io/cozinha-do-flavio-app/ (abra no celular e instale pelo menu do Chrome)

![Tela inicial do app Minha Cozinha](docs/print-inicio.png)

## Funcionalidades

- **Curso em ordem:** cada aula traz a ideia da técnica, o que observar, a receita e o que fazer se der errado.
- **Modo cozinhar:** um passo por tela, com letras grandes e botões ao alcance do polegar.
  - O nível de fogo aparece desenhado e escrito por extenso.
  - O timer guarda o horário de término, então continua certo mesmo se a aba for fechada.
  - O sinal de pronto ("furinhos na superfície…") aparece em destaque.
- **"Deu problema?":** ajuda que abre sem sair do passo e mostra primeiro os problemas ligados a ele.
- **Receitas:** livro do curso, favoritas, receitas próprias (formulário "Adicionar receita") e uma aba com 60 receitas do livro do RU da UFRN. Tudo com busca.
- **Lista de compras:** junta os ingredientes das receitas escolhidas e deixa de fora os itens de despensa.
- **Ajudante offline:** responde dúvidas só com o conteúdo das aulas e diz de qual aula veio a resposta. Também adapta receitas com trocas já conferidas ("não tenho creme de leite", "na airfryer").
- **Progresso portátil:** o progresso é salvo no aparelho e pode ser levado para outro por uma cópia em texto.

## Tecnologias

- **HTML, CSS e JavaScript** sem framework, com o app inteiro em um único arquivo.
- **PWA:** service worker com cache versionado e web app manifest, para instalar o app e usar sem internet.
- **Node.js** para os scripts de build, verificação e publicação.
- **Testes com `node:test`:** 47 testes unitários do Ajudante, da busca no livro, das receitas próprias e das contas da semana.
- **Teste de ponta a ponta offline:** sobe um servidor local com Python, abre o app no Edge, corta a internet e confere se o app e o progresso continuam funcionando.
- **GitHub Pages** para a hospedagem. O script de publicação testa, monta e envia o app para um repositório separado.

## Como rodar

Precisa do Node 18 ou mais novo.

```bash
# ver o app: abra cozinha-do-flavio.html no navegador

node verificar-conteudo.mjs     # confere módulos, aulas, técnicas e receitas
node --test testar-ajudante.mjs testar-livro.mjs testar-receita-propria.mjs testar-semana.mjs

node montar-app.mjs             # gera o app instalável na pasta app/
node testar-app-offline.mjs     # teste offline (precisa de Edge e Python)
node publicar-app.mjs           # testa, monta e publica no GitHub Pages
```

## Estrutura

| Arquivo | O que é |
|---|---|
| `cozinha-do-flavio.html` | O app inteiro: estilos, conteúdo do curso e código |
| `verificar-conteudo.mjs` | Valida o conteúdo do curso antes de publicar |
| `testar-*.mjs` | Testes unitários e o teste offline |
| `montar-app.mjs` | Gera o service worker, o manifest e copia fontes e ícones para `app/` |
| `publicar-app.mjs` | Roda os testes, monta e publica em `ambiplay/cozinha-do-flavio-app` |
| `app-fontes/` | Fontes e ícones do app instalável |
| `PRODUCT.md` · `DESIGN.md` | Para quem é o app e o sistema de design |
| `docs/superpowers/` | Especificações e planos de cada etapa do projeto |

O conteúdo do curso fica entre os marcadores `/*CONTEUDO-INI*/` e `/*CONTEUDO-FIM*/` dentro do HTML. A base do Ajudante fica entre `/*AJUDANTE-INI*/` e `/*AJUDANTE-FIM*/`.

O app também roda como artifact do claude.ai. Nesse modo, as mesmas ajudas usam o Claude, que também cria receitas novas só com as técnicas que a pessoa já aprendeu.
