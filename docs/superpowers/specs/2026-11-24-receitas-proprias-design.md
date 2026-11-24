# Adicionar receitas próprias (vistas em vídeos e sites)

## Por quê
O usuário encontra receitas em vídeos e sites e quer guardá-las no app para cozinhar com
o mesmo passo a passo, timer e lista de compras das receitas do curso. No app instalado
(GitHub Pages) não há Claude, então hoje não existe jeito nenhum de pôr uma receita nova.

## Objetivos
- Formulário para adicionar uma receita à mão, que funcione sem internet e sem Claude.
- A receita adicionada funciona como as outras: cozinhar passo a passo, timer, porções,
  lista de compras, favoritar, apagar.
- Dá para editar depois (receita digitada assistindo vídeo costuma ter erro).

## Fora do escopo
- Ler um link e importar a receita sozinho (o navegador não consegue buscar o site).
- Colar a página inteira numa caixa só e o app adivinhar as partes (abordagem 2, descartada).
- Fotos, utensílios, sinal de "pronto quando" por passo.

## Abordagens
1. **Formulário com caixas separadas (escolhida pelo usuário).** Nome, tempo, porções,
   ingredientes um por linha, passos um por linha, link opcional. Serve para site (colar
   cada bloco) e para vídeo (digitar). Previsível.
2. Uma caixa só para colar tudo, com o app separando ingredientes e passos. Mais rápida
   quando acerta, mas cada site escreve de um jeito e não ajuda em vídeo. Descartada.

## Como fica
- **Onde:** na aba Receitas → Criadas, botão "Adicionar receita" sempre visível (ao lado
  do botão do Claude quando ele existir). O texto da aba vazia passa a citar essa opção.
- **Campos:** Nome (obrigatório), Tempo total em minutos, Rende quantas porções (padrão 3),
  Ingredientes (um por linha, pelo menos 1), Modo de fazer (um por linha, pelo menos 2),
  Link do vídeo ou site (opcional).
- **Ingredientes:** se a linha começa com quantidade e unidade conhecida ("500 g de frango",
  "2 xícaras de arroz", "1/2 colher de sopa de sal", "3 dentes de alho", "2 ovos"), vira
  quantidade + unidade + item, para as porções e a lista de compras somarem certo. Se não
  reconhecer, a linha inteira vira o item, sem quantidade. *(decisão minha)*
- **Passos:** se o texto fala em tempo ("8 minutos", "30 min", "1 hora", "40 segundos"),
  o passo ganha timer. Se fala "fogo baixo/médio/alto", ganha o indicador de fogo. *(minha)*
- **Na lista e na página:** etiqueta "minha" (em vez de "do Claude"); na página, "Sua
  receita" e o link "Ver a receita original" quando houver. Botões "Editar" e "Apagar".
- **Editar:** abre o mesmo formulário preenchido; salvar substitui a receita (mesmo id).
- **Sem bloqueio de técnicas nem de porco:** a receita é do usuário, fica sempre aberta.
  *(minha)*
- **Dados:** salva em `receitas` com id `m-…`, `origem: "sua"`, `link`, `porcoes`,
  `exige: []`. Continua passando na validação de cópia/backup (título, ingredientes,
  ≥ 2 passos com texto).

## Para quem for construir
Formato exato do parser de quantidades/unidades, layout do formulário dentro do diálogo
existente (`openDlg`), e mensagens de erro de campo.
