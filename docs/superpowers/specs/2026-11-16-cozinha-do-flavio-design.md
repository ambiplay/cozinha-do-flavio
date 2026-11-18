# Cozinha do Flavio: desenho do app

Data: 2026-11-16. Estado: aprovado pelo Flavio em 2026-11-16, com as respostas da seção 8.

Legenda: **[Flavio]** é o que ele disse ou escolheu. **[proposta]** é decisão minha, que ele pode trocar.

## 1. Para que serve

Um curso de cozinha para uma pessoa só. **[Flavio]** Ele nunca cozinhou sozinho: sabe usar fogão, airfryer, micro-ondas e panelas, e já ajudou a mãe, mas sempre no trabalho braçal, sem conduzir o prato. Quer aprender aos poucos e depois fazer receitas diferentes.

O que falta a ele não é força nem equipamento, é julgamento: ler a receita antes, organizar a bancada, controlar o fogo, saber quando está pronto e o que fazer quando dá errado. O curso existe para ensinar isso.

Sucesso: o Flavio faz um almoço completo sozinho, sem ninguém conduzindo, e consegue pegar uma receita nova e executá-la sem medo.

## 2. Objetivos e limites

**Objetivos**
- Uma sequência confiável de aulas, do zero até a autonomia.
- Toda aula termina num prato de verdade, que ele come.
- Um modo de cozinhar que funciona no celular, na bancada, com as mãos ocupadas.
- Receitas novas se abrem conforme as técnicas são dominadas.
- O Claude ajuda onde texto fixo não alcança (dúvidas, adaptações, receitas novas).

**Fora do escopo (por enquanto)**
- Calorias, dieta e nutrição.
- Calendário de refeições da semana.
- Vídeos e fotos dos pratos.
- Outros usuários, compartilhamento, cadastro.

**O que seria um fracasso mesmo funcionando**
- Virar um mural de receitas que não ensina nada.
- Aulas com tanto texto que não dá para ler com a panela no fogo.
- Bloqueios que impedem de cozinhar o que ele quer hoje.
- O Claude inventar receita acima do nível dele ou dar orientação insegura (frango malpassado, pressão aberta à força).

## 3. Restrições

Mesmo molde dos outros dois apps (Estudos e Minhas Finanças):

- Um arquivo HTML único, `cozinha-do-flavio.html`, com CSS e JS embutidos, sem build e sem framework.
- Interface, código e comentários em português do Brasil.
- Publicado como artifact privado no claude.ai. Dados na conta dele via `window.claude` (db e respostas do Claude), com modo local em `localStorage` quando aberto fora do Claude. O arquivo só tem código e o conteúdo do curso; o progresso nunca fica nele.
- Scripts externos só de CDNs aprovados; fontes só do Google Fonts.
- Funciona igual no celular e no computador. Contraste WCAG AA nos dois temas, alvos de toque de 44px, respeito a movimento reduzido, tema claro e escuro com alternância manual.
- O construtor deve carregar as skills `artifact-design` e `artifact-capabilities` antes de escrever o arquivo; a API exata do `window.claude` vem de lá, não deste documento.

## 4. Caminhos considerados

1. **Currículo fixo escrito no arquivo.** Ordem e qualidade garantidas, funciona sem o Claude. Limite: só existe o que foi escrito.
2. **Currículo fixo + Claude dentro.** A espinha é a do 1; o Claude tira dúvidas no passo, adapta receitas e cria novas no nível dele.
3. **Tudo gerado pelo Claude na hora.** Infinito, mas sem ordem confiável e com qualidade variável.

**[Flavio] Escolhido: o 2.** Um iniciante precisa de sequência confiável; o Claude entra como apoio. Consequência: o curso inteiro tem de funcionar sem o Claude. Tudo que depende dele some ou fica desabilitado no modo local.

## 5. O curso **[proposta]**

Onze módulos em ordem, com 3 a 4 aulas cada (cerca de 35 aulas). Cada módulo fecha com um prato que junta o que foi visto.

| # | Módulo | O que se aprende | Pratos das aulas |
|---|--------|------------------|------------------|
| 0 | Antes de acender o fogo | Ler a receita inteira, separar tudo antes, medidas (xícara, colher, gramas), os três níveis de fogo, segurança (faca, óleo quente, cabo da panela) | Sem prato: uma aula curta de bancada e um pão na chapa para treinar fogo |
| 1 | Ovos | Controle de fogo e ponto | Ovo cozido nos três pontos, ovo mexido cremoso, ovo frito, omelete |
| 2 | Faca | Segurar a faca, a mão em garra, cortar cebola, alho, tomate | Vinagrete, salada temperada, guacamole |
| 3 | Refogado e arroz | A base da cozinha brasileira: cebola e alho na gordura | Arroz branco soltinho, arroz com legumes, couve refogada |
| 4 | Feijão | Panela de pressão sem medo, temperar no final | Feijão de pressão, feijão temperado, prato feito completo |
| 5 | Massas e molhos | Água salgada, al dente, molho que gruda na massa | Alho e óleo, molho de tomate caseiro, molho branco |
| 6 | Carnes na frigideira | Selar, não mexer, deixar descansar, ponto seguro do frango | Bife acebolado, frango grelhado suculento, carne moída refogada |
| 7 | Legumes | Assar, cozinhar no vapor, saltear, amassar | Legumes assados (forno ou airfryer), purê de batata, brócolis no alho |
| 8 | Forno | Pré-aquecer, altura da grade, testar o ponto | Frango assado com batatas, bolo de cenoura, escondidinho |
| 9 | Panela funda | Ensopar, engrossar, cozinhar devagar | Sopa de legumes, frango ensopado, strogonoff |
| 10 | Cozinhar sem receita | Provar e corrigir: sal, ácido, gordura, ervas; salvar um prato que salgou; planejar a ordem de um almoço | Prova final: um almoço completo sozinho |

**Anatomia de uma aula**
1. **A ideia** em três ou quatro frases: o que esta técnica faz e por quê.
2. **O que observar**: os sinais de olho, ouvido e nariz ("o alho está pronto quando cheira doce e ainda está claro").
3. **A receita da aula**: porções ajustáveis, ingredientes, utensílios e passos. Cada passo traz, quando faz sentido, o nível de fogo, um timer e o sinal de que está pronto.
4. **Se der errado**: os dois ou três erros mais comuns e como consertar.
5. **Como ficou?** Depois de cozinhar, ele marca *ficou bom*, *mais ou menos* ou *deu errado* e pode anotar uma frase. *Ficou bom* conclui a aula. Nos outros casos o app sugere repetir e mostra o que ajustar.

**Ordem e bloqueio.** A ordem é recomendada, e a próxima aula aparece em destaque. Pular é permitido com um toque em "já sei fazer isso", para o bloqueio nunca impedir de cozinhar.

**Receitas além das aulas.** Um livro com cerca de 25 receitas fixas, cada uma marcada com as técnicas que exige. Uma receita se abre quando as aulas dessas técnicas estão concluídas; fechada, mostra quais aulas faltam. As receitas criadas pelo Claude entram no mesmo livro.

## 6. O app **[proposta]**

Cinco seções. No celular, barra inferior; no computador, navegação lateral ou superior (decisão do visual).

- **Início.** Responde "o que eu cozinho agora?": a próxima aula, o que ele já sabe fazer (contagem de técnicas e pratos), e as aulas marcadas para repetir.
- **Curso.** A trilha dos onze módulos com o progresso de cada um; abre a aula.
- **Receitas.** O livro: abertas, fechadas (com o que falta), criadas pelo Claude e favoritas.
- **Compras.** Lista montada a partir dos ingredientes de uma aula ou receita, com itens para riscar e itens avulsos.
- **Técnicas.** Glossário de consulta rápida: refogar, selar, al dente, banho-maria, pontos do ovo, tabela de medidas.

**Modo cozinhar** (aberto a partir de qualquer aula ou receita). Tela cheia, um passo por vez, letra grande, botões grandes de anterior e próximo, tela sempre acesa quando o navegador permitir, timers com som que continuam ao trocar de passo, e o nível de fogo do passo sempre visível. Sai do modo direto para "Como ficou?".

**O Claude dentro do app** (só quando disponível):
- **Dúvida no passo**: pergunta com o contexto da receita e do passo atual.
- **Adaptar**: "não tenho tal ingrediente" ou "o que dá para fazer com o que tenho em casa", sempre dentro das técnicas que ele já concluiu.
- **Receita nova no meu nível**: ao concluir um módulo, o Claude cria uma receita usando só técnicas concluídas, no mesmo formato das fixas, e ela é salva no livro.
- **O que deu errado?**: a partir da anotação de "Como ficou?", um diagnóstico curto.

Todos os pedidos ao Claude levam as mesmas regras: português simples, nível do aluno, e segurança alimentar conservadora.

**Dados.** O conteúdo do curso (módulos, aulas, receitas fixas, glossário) é uma constante no código. Na conta dele ficam só: progresso por aula (estado, data, avaliação, anotação), receitas criadas, favoritas, lista de compras, conversas de dúvida e preferências. Toda escrita passa por um ponto único que atualiza a tela e depois persiste, como no Estudos.

## 7. O visual **[proposta]**

Os apps do Flavio não repetem visual: o Estudos é um forte de cobertor (azul-noite e amarelo), o Minhas Finanças é um encarte de supermercado (amarelo e azul-royal). A Cozinha ganha um terceiro mundo, com o mesmo cuidado.

**Direção: louça de ágata.** A louça esmaltada das cozinhas do Nordeste: branco de esmalte levemente salpicado, borda verde-garrafa em filete duplo contornando as superfícies, vermelho-tomate como cor de ação. Verde e vermelho mantêm a Cozinha longe do azul e amarelo dos outros dois.

**Elemento-assinatura: a boca do fogão.** Um indicador de fogo (baixo, médio, alto) desenhado como chama, presente em todo passo que vai ao fogo. É o julgamento central do curso transformado em componente.

Tipografia, medidas e detalhes ficam para a construção, com a skill `impeccable`, como nos outros apps. As fontes não devem repetir as do Estudos nem as do Finanças.

Voz: a mesma dos outros apps. Português direto e amigável, frases curtas, falando com o Flavio pelo nome.

## 8. Respostas do Flavio que moldam as aulas

1. **[Flavio] Sem carne de porco nem derivados**, por gosto. Nenhuma aula ou receita fixa usa porco, bacon, linguiça de porco, presunto, calabresa ou banha; onde a receita tradicional leva (feijão, por exemplo), o tempero é outro. Os pedidos ao Claude levam essa regra. O resto (boi, frango, ovo, leite, glúten) está liberado.
2. **[Flavio] Cozinha para 3 pessoas.** Porção padrão 3, ajustável de 1 a 6 **[proposta]**.
3. **[Flavio] Tem panela de pressão e forno.** Equipamento considerado: fogão, forno, airfryer, micro-ondas, panelas comuns e panela de pressão.

## 9. O que fica para quem constrói

- Os textos das aulas, receitas e glossário, dentro do currículo acima.
- Estrutura interna do código, seguindo as convenções do Estudos onde fizer sentido (vistas com `mount` e `update`, ponto único de escrita, `esc()` em todo valor colocado no HTML).
- Detalhes do visual dentro da direção da seção 7.
- A ordem de construção: é aceitável publicar primeiro com os módulos 0 a 5 completos e escrever os módulos 6 a 10 em seguida, desde que a trilha mostre os onze desde o início.
