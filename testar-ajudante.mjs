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
    "BASICOS", "sugerir", "separarIngredientes", "ingredientesComuns", "diagnosticar", "lerCopia", "lembreteCopia"];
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

// Perguntas do jeito que o aluno faria, e um trecho que a resposta certa precisa ter.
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

// ---------- Adaptar ----------
const todasReceitas = () => [...Object.values(A.AULAS).map((a) => ({ ...a.receita, id: a.id })), ...A.LIVRO];
const todas = () => new Set(Object.keys(A.TECNICAS));

test("toda adaptação oferecida gera receita válida, mesmo com tudo trancado", () => {
  A.setSab(new Set());
  let n = 0;
  for (const r of todasReceitas()) {
    const o = A.opcoesAdaptar(r);
    for (const t of o.trocas) { n++; assert.ok(A.validarReceita(A.adaptarReceita(r, { tipo: "troca", ...t }), todas()), `${r.id}: ${t.troca.por}`); }
    for (const e of o.equipamentos) { n++; assert.ok(A.validarReceita(A.adaptarReceita(r, { tipo: "equipamento", equipamento: e }), todas()), `${r.id}: ${e.id}`); }
  }
  assert.ok(n > 40, `só ${n} opções`);
});

test("creme de leite tem troca e a troca aparece nos passos", () => {
  const r = todasReceitas().find((x) => x.id === "strogonoff");
  const t = A.opcoesAdaptar(r).trocas.find((x) => x.troca.por === "requeijão cremoso");
  assert.ok(t);
  const n = A.adaptarReceita(r, { tipo: "troca", ...t });
  assert.equal(n.ingredientes[t.indice].item, "requeijão cremoso");
  assert.ok(!JSON.stringify(n.passos).toLowerCase().includes("creme de leite"));
  assert.equal(r.ingredientes[t.indice].item.includes("creme de leite"), true, "a original não muda");
});

test("forno vira airfryer: 20 graus a menos e 80% do tempo", () => {
  const r = todasReceitas().find((x) => x.id === "frango-assado");
  const e = A.opcoesAdaptar(r).equipamentos.find((x) => x.id === "airfryer");
  const n = A.adaptarReceita(r, { tipo: "equipamento", equipamento: e });
  assert.match(n.passos[1].txt, /180 graus/);
  assert.equal(n.passos[3].timer, 2400);
  assert.ok(!/forno/i.test(JSON.stringify(n.passos)));
  assert.ok(n.utensilios.includes("Airfryer"));
});

test("panela de pressão no picadinho", () => {
  const r = todasReceitas().find((x) => x.id === "r-picadinho");
  const e = A.opcoesAdaptar(r).equipamentos.find((x) => x.id === "pressao");
  const n = A.adaptarReceita(r, { tipo: "equipamento", equipamento: e });
  assert.equal(n.passos[2].timer, 900);
  assert.match(n.passos[3].txt, /pressão sair toda/);
  assert.ok(n.exige.includes("pressao"));
});

test("dá para adaptar uma receita já adaptada, sem repetir a mesma troca de equipamento", () => {
  const r = todasReceitas().find((x) => x.id === "frango-assado");
  const e = A.opcoesAdaptar(r).equipamentos[0];
  const n1 = A.adaptarReceita(r, { tipo: "equipamento", equipamento: e });
  const o = A.opcoesAdaptar(n1);
  assert.equal(o.equipamentos.length, 0);
  assert.ok(o.trocas.length > 0);
  const n2 = A.adaptarReceita(n1, { tipo: "troca", ...o.trocas[0] });
  assert.ok(A.validarReceita(n2, todas()));
});

test("trocas nunca trazem porco nem limão na limonada", () => {
  for (const t of A.TROCAS) assert.ok(!A.PORCO.test(t.por + " " + t.obs), t.por);
  const lim = todasReceitas().find((x) => x.id === "limonada");
  assert.ok(!A.opcoesAdaptar(lim).trocas.some((t) => t.troca.por === "vinagre"));
});

test("a troca acerta o artigo nos passos", () => {
  const r = todasReceitas().find((x) => x.id === "brocolis-alho");
  const t = A.opcoesAdaptar(r).trocas.find((x) => x.troca.por === "couve-flor");
  const txt = JSON.stringify(A.adaptarReceita(r, { tipo: "troca", ...t }).passos);
  assert.match(txt, /a couve-flor/);
  assert.doesNotMatch(txt, /o couve-flor/);
  const m = todasReceitas().find((x) => x.id === "ovo-mexido");
  const tm = A.opcoesAdaptar(m).trocas.find((x) => x.troca.por === "óleo");
  assert.match(JSON.stringify(A.adaptarReceita(m, { tipo: "troca", ...tm }).passos), /Aqueça o óleo/);
});

// ---------- O que dá pra fazer / O que deu errado ----------
test("sugere receitas com o que tem, separando as trancadas", () => {
  const rs = todasReceitas();
  const sab = new Set(["brando", "picar"]);
  const s1 = A.sugerir(["ovos", "tomate", "queijo"], rs, sab);
  assert.ok(s1.agora.some((x) => x.id === "r-mexido-tomate"));
  assert.ok(s1.agora.some((x) => x.id === "ovo-cozido"), "receita de aula nunca é trancada");
  const s2 = A.sugerir(["ovos", "tomate", "queijo"], rs, new Set());
  const d = s2.depois.find((x) => x.id === "r-mexido-tomate");
  assert.ok(d);
  assert.deepEqual(d.aprender.sort(), ["brando", "picar"]);
  assert.ok(d.aulas.length > 0, "diz qual aula destrava");
  const m = s1.agora.find((x) => x.id === "r-mexido-tomate");
  assert.deepEqual(m.faltam, ["manteiga"]);
  assert.ok(!m.faltam.includes("sal"), "básicos não contam");
});

test("sugerir aceita texto solto e não quebra com vazio", () => {
  assert.deepEqual(A.sugerir([], todasReceitas(), new Set()), { agora: [], depois: [] });
  const s = A.sugerir(A.separarIngredientes("Frango, batata e cenoura"), todasReceitas(), new Set(Object.keys(A.TECNICAS)));
  assert.deepEqual(A.separarIngredientes("Frango, batata e cenoura"), ["frango", "batata", "cenoura"]);
  assert.ok(s.agora.length > 0);
  for (let i = 1; i < s.agora.length; i++) assert.ok(s.agora[i - 1].cobertura >= s.agora[i].cobertura, "ordenado por cobertura");
});

test("chips de ingredientes comuns", () => {
  const c = A.ingredientesComuns(todasReceitas());
  assert.ok(c.length >= 10 && c.length <= 16);
  assert.ok(c.includes("frango") && c.includes("ovos"));
});

test("diagnosticar acha o erro pela anotação", () => {
  const e = A.AULAS["ovo-cozido"].erros;
  assert.equal(A.diagnosticar("rachou a casca", e)[0], 0);
  assert.equal(A.diagnosticar("a gema ficou verde", e)[0], 2);
  assert.deepEqual(A.diagnosticar("", e), []);
  assert.deepEqual(A.diagnosticar("não sei", e), []);
});

test("o script inteiro do app carrega (sem nomes repetidos)", () => {
  const s = html.slice(html.lastIndexOf("<script>") + 8, html.lastIndexOf("</script>"));
  assert.doesNotThrow(() => new Function(s));
});

// ---------- Cópia do progresso ----------
test("lerCopia aceita só uma cópia do app", () => {
  const boa = JSON.stringify({ app: "cozinha-do-flavio", versao: 1, exportado: "2026-11-23T10:00:00Z",
    dados: { progresso: { "ovo-cozido": { estado: "feita" } }, receitas: {}, favoritas: {}, compras: {}, conversas: {}, config: {} } });
  const r = A.lerCopia(boa);
  assert.equal(r.ok, true);
  assert.equal(r.dados.progresso["ovo-cozido"].estado, "feita");
  for (const ruim of ["", "{", "[]", "null", JSON.stringify({ app: "outro", dados: {} }), JSON.stringify({ app: "cozinha-do-flavio" }),
    JSON.stringify({ app: "cozinha-do-flavio", dados: { progresso: [] } }), JSON.stringify({ app: "cozinha-do-flavio", dados: { progresso: "x" } })]) {
    const x = A.lerCopia(ruim);
    assert.equal(x.ok, false, ruim);
    assert.ok(x.motivo && /[a-zà-ú]/.test(x.motivo), ruim);
  }
  // coleções desconhecidas são ignoradas; faltando, viram vazias
  const parcial = A.lerCopia(JSON.stringify({ app: "cozinha-do-flavio", versao: 1, dados: { progresso: {}, estranho: { a: 1 } } }));
  assert.equal(parcial.ok, true);
  assert.deepEqual(Object.keys(parcial.dados).sort(), ["compras", "config", "conversas", "favoritas", "progresso", "receitas"]);
});

test("lerCopia descarta receita criada mal formada", () => {
  const boa = { id: "g-1", titulo: "Boa", porcoes: 3, minutos: 10, ingredientes: [{ q: 1, u: "", item: "ovo" }], utensilios: [], passos: [{ txt: "a", fogo: null, timer: null }, { txt: "b", fogo: 1, timer: 60 }], exige: [] };
  const r = A.lerCopia(JSON.stringify({ app: "cozinha-do-flavio", versao: 1, dados: { receitas: { "g-1": boa, "g-2": { titulo: "sem passos" }, "g-3": null } } }));
  assert.equal(r.ok, true);
  assert.deepEqual(Object.keys(r.dados.receitas), ["g-1"]);
});

test("lerCopia aceita o id novo (minha-cozinha) e o antigo", () => {
  const dados = { progresso: { "ovo-cozido": { estado: "feita" } } };
  assert.equal(A.lerCopia(JSON.stringify({ app: "minha-cozinha", versao: 1, dados })).ok, true);
  assert.equal(A.lerCopia(JSON.stringify({ app: "cozinha-do-flavio", versao: 1, dados })).ok, true);
  assert.equal(A.lerCopia(JSON.stringify({ app: "minha-cozinha" })).ok, false);
});

test("lembreteCopia: avisa sem cópia ou com cópia velha, só se houver o que perder", () => {
  const agora = Date.parse("2026-11-24T12:00:00Z"), dia = 864e5;
  assert.equal(A.lembreteCopia(null, agora, false), null);
  assert.deepEqual(A.lembreteCopia(null, agora, true), { nunca: true, dias: null });
  assert.equal(A.lembreteCopia(new Date(agora - 13 * dia).toISOString(), agora, true), null);
  assert.equal(A.lembreteCopia(new Date(agora - 14 * dia).toISOString(), agora, true), null);
  assert.deepEqual(A.lembreteCopia(new Date(agora - 15 * dia).toISOString(), agora, true), { nunca: false, dias: 15 });
  assert.deepEqual(A.lembreteCopia("lixo", agora, true), { nunca: true, dias: null });
});
