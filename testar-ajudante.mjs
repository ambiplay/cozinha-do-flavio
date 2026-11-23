// Testes do Ajudante (a ajuda offline do app). Uso: node --test testar-ajudante.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("./cozinha-do-flavio.html", import.meta.url), "utf8");
const bloco = (ini, fim) => {
  const m = html.match(new RegExp(`/\\*${ini}\\*/([\\s\\S]*?)/\\*${fim}\\*/`));
  if (!m) throw new Error(`bloco ${ini} não encontrado`);
  return m[1];
};

// Avalia conteúdo + validação + Ajudante juntos, como no app.
// tecnicasSabidas() é trocada por um conjunto controlado pelo teste.
export function carregarAjudante() {
  const nomes = ["TECNICAS", "MODULOS", "AULAS", "LIVRO", "escalar", "PORCO", "validarReceita",
    "normalizar", "montarBase", "buscar", "PERGUNTAS", "SINONIMOS",
    "TROCAS", "EQUIPAMENTO", "opcoesAdaptar", "adaptarReceita",
    "BASICOS", "sugerir", "ingredientesComuns", "diagnosticar", "lerCopia"];
  const corpo = bloco("CONTEUDO-INI", "CONTEUDO-FIM") +
    "\nlet __sab=new Set();const tecnicasSabidas=()=>__sab;\n" +
    bloco("VALIDAR-INI", "VALIDAR-FIM") + "\n" + bloco("AJUDANTE-INI", "AJUDANTE-FIM") +
    `\n;return {${nomes.map(n => `${n}:typeof ${n}==="undefined"?undefined:${n}`).join(",")},setSab:s=>{__sab=s}}`;
  return new Function(corpo)();
}

const A = carregarAjudante();
const base = A.montarBase(A.TECNICAS, A.AULAS, A.LIVRO);

test("normalizar ignora acento, caixa e pontuação", () => {
  assert.deepEqual(A.normalizar("Ó ÓLEO tá quente??"), A.normalizar("o oleo esta quente"));
  assert.equal(A.normalizar("o oleo esta quente").length, 2); // "oleo" e "quente"; o resto é palavra vazia
});

test("acha o erro da aula atual", () => {
  const r = A.buscar("a casca do ovo rachou", base, { aulaId: "ovo-cozido" });
  assert.equal(r.achou, true);
  assert.equal(r.principal.fonte.id, "ovo-cozido");
});

test("admite quando não sabe", () => {
  assert.equal(A.buscar("qual a capital da França?", base).achou, false);
  assert.equal(A.buscar("", base).achou, false);
  assert.equal(A.buscar("   ???  ", base).achou, false);
  for (const q of ["qual o melhor time de futebol", "me conta uma piada", "como trocar o pneu do carro", "quanto custa um celular"])
    assert.equal(A.buscar(q, base).achou, false, q);
});

test("usa o passo atual", () => {
  const ctx = { passo: { txt: "Doure o alho em fogo baixo, mexendo.", pronto: "alho dourado claro, cheiroso" } };
  const r = A.buscar("quando paro de mexer o alho?", base, ctx);
  assert.equal(r.achou, true);
  assert.match(r.principal.resposta, /dourado claro/);
});

test("no máximo dois extras, sem repetir o principal", () => {
  const r = A.buscar("arroz grudou no fundo da panela", base);
  assert.ok(r.extras.length <= 2);
  assert.ok(!r.extras.includes(r.principal));
});

// Perguntas do jeito que o Flavio faria, e um trecho que a resposta certa precisa ter.
const REAIS = [
  ["como sei que o óleo está quente", /borbulh/i],
  ["o alho queimou o que faço", /amargo/i],
  ["grudou tudo na panela", /grud|solt/i],
  ["o frango ficou cru por dentro", /cru|rosad|74|cozid/i],
  ["como sei que o frango está cozido", /rosad|transparente|suco/i],
  ["ficou salgado demais", /sal/i],
  ["esqueci de colocar sal", /sal/i],
  ["quanto tempo dura na geladeira", /dias/i],
  ["posso congelar a comida que sobrou", /congel/i],
  ["quanto é uma xícara", /240|ml/i],
  ["quanto é uma colher de sopa", /15|ml/i],
  ["o arroz ficou empapado", /água|empap/i],
  ["o arroz queimou no fundo", /fundo|queim/i],
  ["o arroz ficou duro", /água|duro/i],
  ["a panela de pressão é perigosa", /válvula|pressão/i],
  ["quando conto o tempo da panela de pressão", /chiar|apit/i],
  ["como abrir a panela de pressão", /pressão|vapor|sair/i],
  ["o macarrão grudou", /água|mex/i],
  ["quanta água para o macarrão", /litro|água/i],
  ["como sei que o macarrão está no ponto", /dente|prov/i],
  ["o feijão ficou duro", /duro|pressão|tempo|molho/i],
  ["o ovo frito grudou na frigideira", /grud|óleo|quente/i],
  ["a carne soltou água e não dourou", /água|lote|panela cheia|aos poucos/i],
  ["como cortar cebola sem chorar", /faca|cebola/i],
  ["me cortei com a faca", /pressione|água|corte/i],
  ["me queimei no fogão", /água corrente|fria/i],
  ["pegou fogo na panela", /tampa|abafe|nunca.*água/i],
  ["o que é fogo médio", /médio|chama/i],
  ["o que significa refogar", /refog/i],
  ["preciso preaquecer o forno", /preaquec|10 minutos|15 minutos/i],
  ["como usar a airfryer", /airfryer|cesto/i],
  ["posso lavar o frango", /lav/i],
  ["como sei se o ovo está bom", /água|afund|boia/i],
];
test("perguntas reais têm resposta certa", () => {
  const falhas = [];
  for (const [q, re] of REAIS) {
    const r = A.buscar(q, base);
    if (!r.achou || !re.test(r.principal.resposta)) falhas.push(`${q} → ${r.achou ? r.principal.resposta.slice(0, 70) : "(nada)"}`);
  }
  assert.deepEqual(falhas, []);
});
