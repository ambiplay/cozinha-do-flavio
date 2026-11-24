# Cozinha mais dinâmica (movimento + Início vivo)

## Por quê
O usuário quer o app tão dinâmico quanto a Central, o Estudos e o Finanças. Escolheu as duas partes:
o movimento que os outros apps têm e um Início no estilo da Central.

## Abordagem (uma só faz sentido)
Reaproveitar o sistema de movimento que a Central e o Estudos já usam (mesmas animações `vUp`, `vGrow`,
`vRise`, `vPop`, `vFade`, `vToast`, contagem dos números, classe `vin` ao trocar de tela), adaptado ao
DOM da cozinha. Nada de biblioteca: CSS + um pouco de JS, como nos outros apps. Visual da cozinha
mantido (verde-garrafa, tomate, louça de ágata), como pede o DESIGN.md.

## Movimento
- Trocar de tela: os blocos entram subindo, um depois do outro (atraso escalonado).
- Números de "O que você já sabe" contam do zero; barra de progresso cresce da esquerda.
- Colunas do gráfico da semana sobem.
- Aba atual da barra de navegação e aba selecionada em Receitas dão um pulinho.
- Diálogo sobe e o fundo escurece em fade; avisos (toasts) deslizam.
- Tudo dentro de `prefers-reduced-motion: no-preference`; com movimento reduzido, nada anima.
- O modo cozinhar não ganha animação de entrada (é tela de uso com a mão suja). *(decisão minha)*

## Início vivo
- Cartão de topo: data por extenso ("TERÇA, 24 DE NOVEMBRO"), saudação atual e uma panela desenhada
  em SVG com vapor subindo e chama tremulando (estático com movimento reduzido).
- "Esta semana": 7 colunas (seg a dom), altura = pratos registrados no dia, hoje em tomate,
  total da semana ao lado. Sem nada na semana: texto curto convidando a cozinhar.
- Sequência em **semanas** seguidas com pelo menos um prato registrado (ninguém cozinha todo dia;
  sequência diária desanimaria). *(decisão minha)* Só aparece a partir de 2 semanas.
- Sem relógio e sem clima: clima precisa de internet e de serviço externo, e o app funciona offline.
  *(decisão minha)*

## Dados
- Ao registrar como ficou (`avaliar`), a entrada de `progresso` ganha `datas: [...]` (data de cada vez,
  até 60). Formato de cópia não muda; cópias antigas continuam valendo.
- Entradas antigas sem `datas` contam uma vez, pela `data` que já têm.
- Funções puras testáveis: `diasCozinhados(progresso) -> {data: n}`, `semanaAtual(contagem, hoje)`,
  `sequenciaSemanas(contagem, hoje)`.

## Fora do escopo
Clima, relógio, novas cores, mudar o modo cozinhar, gráficos além da semana.
