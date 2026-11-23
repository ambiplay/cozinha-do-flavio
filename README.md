# Cozinha do Flavio

Um curso de cozinha passo a passo, para quem nunca cozinhou sozinho. São 11 módulos com 33 aulas: cada aula ensina uma técnica com um prato de verdade, e cada técnica concluída abre receitas novas num livro de 24 receitas. Tudo para 3 pessoas e sem carne de porco.

O app é um único arquivo HTML, feito para usar no celular, apoiado na bancada. Ele roda de dois jeitos:

- **App instalado no celular, sem internet:** https://ambiplay.github.io/cozinha-do-flavio-app/
- **Dentro do claude.ai** (artifact privado), onde o Claude ajuda com dúvidas e receitas novas.

## Instalar no Android

1. Abra https://ambiplay.github.io/cozinha-do-flavio-app/ no **Chrome**, com internet.
2. Toque nos três pontinhos (⋮) e em **"Adicionar à tela inicial"** (ou **"Instalar app"**).
3. Pronto: o ícone da panela aparece na tela inicial e o app abre mesmo no modo avião.

Quando sair uma versão nova, ela chega sozinha: abra o app com internet duas vezes.

## Levar o progresso do claude.ai para o celular

1. No app do claude.ai, na tela **Início**, toque em **"Salvar cópia do progresso"** e copie o texto.
2. No app instalado, na tela **Início**, toque em **"Carregar cópia"**, cole o texto e confirme.

O progresso do app instalado fica guardado no próprio celular. Use a mesma cópia para trocar de aparelho.

## O que ele faz

- **Curso em ordem:** cada aula traz a ideia da técnica, o que observar, a receita e o que fazer se der errado.
- **Modo cozinhar:** um passo por tela, com letras grandes e botões ao alcance do polegar.
  - Cada passo mostra o nível de fogo, desenhado em chamas e escrito por extenso.
  - O timer guarda o horário de término, então continua certo mesmo se você fechar a aba.
  - O sinal de pronto ("Pronto quando: furinhos na superfície…") aparece em destaque, porque quem decide é o ponto, não o relógio.
- **"Deu problema?":** a ajuda abre sem sair do fogão e mostra primeiro os problemas ligados ao passo atual.
- **Livro de receitas:** as receitas abrem conforme você aprende as técnicas, mas dá para cozinhar qualquer uma antes.
- **Lista de compras:** junta os ingredientes das receitas escolhidas, sem os itens de despensa (água, sal, óleo).
- **Ajudante, sem internet:** fora do claude.ai, um ajudante próprio do app responde dúvidas com o que está nas aulas (e diz de qual aula veio a resposta), adapta receitas com trocas conferidas ("Não tenho creme de leite", "Na airfryer"), mostra o que dá para fazer com o que você tem em casa e ajuda a descobrir o que deu errado. Ele não inventa nada: tudo o que diz foi escrito e conferido antes, sem porco e para 3 pessoas.
- **Claude dentro do app:** no claude.ai, as mesmas ajudas usam o Claude, que também cria receitas novas só com técnicas que você já sabe.

## Arquivos

| Arquivo | O que é |
|---|---|
| `cozinha-do-flavio.html` | O app inteiro: estilos, conteúdo do curso e código |
| `verificar-conteudo.mjs` | Confere o conteúdo do curso e do Ajudante antes de publicar |
| `testar-ajudante.mjs` | Testes do Ajudante (busca, trocas, sugestões, cópia do progresso) |
| `montar-app.mjs` | Gera o app instalável na pasta `app/` |
| `testar-app-offline.mjs` | Abre o app num Edge de teste, desliga a internet e confere se continua funcionando |
| `publicar-app.mjs` | Testa, monta e publica o app no GitHub Pages |
| `app-fontes/` | Fontes e ícones que vão para o app instalável |
| `PRODUCT.md` | Para quem é o app e os princípios do produto |
| `DESIGN.md` | O sistema de design "A Louça de Ágata": cores, tipos e componentes |
| `docs/superpowers/` | O desenho original e o plano de construção |
| `CLAUDE.md` | Instruções para o Claude Code trabalhar neste projeto |

## Como mexer

Antes de publicar uma mudança, confira o conteúdo do curso (precisa do Node 18 ou mais novo):

```bash
node verificar-conteudo.mjs
```

Ele verifica se os 11 módulos e as aulas estão completos, se as técnicas citadas existem, se nenhuma receita tem carne de porco e se a escala de porções funciona.

O conteúdo do curso fica entre os marcadores `/*CONTEUDO-INI*/` e `/*CONTEUDO-FIM*/` dentro do HTML. O que o Ajudante sabe (perguntas comuns, trocas de ingrediente e de equipamento) fica entre `/*AJUDANTE-INI*/` e `/*AJUDANTE-FIM*/`.

Testes e publicação:

```bash
node --test testar-ajudante.mjs   # testes do Ajudante
node montar-app.mjs && node testar-app-offline.mjs   # monta o app e testa sem internet (precisa de Edge e Python)
node publicar-app.mjs             # publica o app instalável no GitHub Pages
```

O app publicado fica num repositório público separado, `ambiplay/cozinha-do-flavio-app`, que só tem os arquivos gerados. Este repositório, com o código, continua privado. A versão do claude.ai é publicada pelo Claude Code, republicando o mesmo arquivo no mesmo artifact.
