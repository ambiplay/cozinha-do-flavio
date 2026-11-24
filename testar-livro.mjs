// Testes da busca no livro de receitas (bloco LIVRO). Uso: node --test testar-livro.mjs
import { test } from "node:test";
import { deepEqual, equal, ok } from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("./cozinha-do-flavio.html", import.meta.url), "utf8");
const ini = html.indexOf("/*LIVRO-INI*/"), fim = html.indexOf("/*LIVRO-FIM*/");
const bloco = ini >= 0 && fim > ini ? html.slice(ini, fim) : "";
const { filtrarReceitas } = new Function(bloco + "; return {filtrarReceitas}")();

const R = (id, titulo, itens) => ({ id, titulo, ingredientes: itens.map(item => ({ q: 1, u: "", item })) });
const livro = [
  R("a", "Frango grelhado", ["peito de frango", "limão", "sal"]),
  R("b", "Arroz soltinho", ["arroz", "cebola", "alho"]),
  R("c", "Purê de batata", ["batatas", "manteiga", "leite"]),
  R("d", "Strogonoff de frango", ["frango", "creme de leite", "cebola"]),
  R("e", "Molho de tomate", ["tomates maduros", "alho"]),
];
const ids = rs => rs.map(r => r.id);

test("bloco LIVRO existe", () => ok(bloco.length > 0));

test("busca vazia devolve tudo, na mesma ordem", () => {
  deepEqual(ids(filtrarReceitas(livro, "")), ["a", "b", "c", "d", "e"]);
  deepEqual(ids(filtrarReceitas(livro, "   ")), ["a", "b", "c", "d", "e"]);
});

test("acha pelo nome e pelo ingrediente; nome vem primeiro", () => {
  deepEqual(ids(filtrarReceitas(livro, "frango")), ["a", "d"]);
  deepEqual(ids(filtrarReceitas(livro, "cebola")), ["b", "d"]);
  deepEqual(ids(filtrarReceitas(livro, "leite")), ["c", "d"]);
  deepEqual(ids(filtrarReceitas(livro, "pure")), ["c"]);
});

test("ignora acento, maiúscula e plural", () => {
  deepEqual(ids(filtrarReceitas(livro, "LIMAO")), ["a"]);
  deepEqual(ids(filtrarReceitas(livro, "purê")), ["c"]);
  deepEqual(ids(filtrarReceitas(livro, "tomate")), ["e"]);
  deepEqual(ids(filtrarReceitas(livro, "batata")), ["c"]);
  deepEqual(ids(filtrarReceitas(livro, "batatas")), ["c"]);
});

test("várias palavras: todas precisam aparecer", () => {
  deepEqual(ids(filtrarReceitas(livro, "frango cebola")), ["d"]);
  deepEqual(ids(filtrarReceitas(livro, "frango batata")), []);
  deepEqual(ids(filtrarReceitas(livro, "molho de tomate")), ["e"]);
});

test("nome vem antes de ingrediente", () => {
  const rs = [R("x", "Bolo simples", ["arroz"]), R("y", "Arroz doce", ["leite"])];
  deepEqual(ids(filtrarReceitas(rs, "arroz")), ["y", "x"]);
});
