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
