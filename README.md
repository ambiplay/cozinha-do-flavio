# Cozinha do Flavio

Um curso de cozinha passo a passo, para quem nunca cozinhou sozinho. São 11 módulos com 33 aulas: cada aula ensina uma técnica com um prato de verdade, e cada técnica concluída abre receitas novas num livro de 24 receitas. Tudo para 3 pessoas e sem carne de porco.

O app é um único arquivo HTML, publicado como artifact privado do claude.ai e feito para usar no celular, apoiado na bancada.

## O que ele faz

- **Curso em ordem:** cada aula traz a ideia da técnica, o que observar, a receita e o que fazer se der errado.
- **Modo cozinhar:** um passo por tela, com letras grandes e botões ao alcance do polegar.
  - Cada passo mostra o nível de fogo, desenhado em chamas e escrito por extenso.
  - O timer guarda o horário de término, então continua certo mesmo se você fechar a aba.
  - O sinal de pronto ("Pronto quando: furinhos na superfície…") aparece em destaque, porque quem decide é o ponto, não o relógio.
- **"Deu problema?":** a ajuda abre sem sair do fogão e mostra primeiro os problemas ligados ao passo atual.
- **Livro de receitas:** as receitas abrem conforme você aprende as técnicas, mas dá para cozinhar qualquer uma antes.
- **Lista de compras:** junta os ingredientes das receitas escolhidas, sem os itens de despensa (água, sal, óleo).
- **Claude dentro do app:** tira dúvidas, adapta receitas, cria receitas novas só com técnicas que você já sabe e ajuda a entender o que deu errado num prato.

## Arquivos

| Arquivo | O que é |
|---|---|
| `cozinha-do-flavio.html` | O app inteiro: estilos, conteúdo do curso e código |
| `verificar-conteudo.mjs` | Confere o conteúdo do curso antes de publicar |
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

O conteúdo do curso fica entre os marcadores `/*CONTEUDO-INI*/` e `/*CONTEUDO-FIM*/` dentro do HTML. A publicação no claude.ai é feita pelo Claude Code, republicando o mesmo arquivo no mesmo artifact.
