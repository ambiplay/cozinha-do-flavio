// Testes das contas da semana do Início (bloco SEMANA). Uso: node --test testar-semana.mjs
import { test } from "node:test";
import { deepEqual, equal, ok } from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("./cozinha-do-flavio.html", import.meta.url), "utf8");
const ini = html.indexOf("/*SEMANA-INI*/"), fim = html.indexOf("/*SEMANA-FIM*/");
const bloco = ini >= 0 && fim > ini ? html.slice(ini, fim) : "";
const { diasCozinhados, semanaAtual, sequenciaSemanas } = new Function(
  bloco + "; return {diasCozinhados,semanaAtual,sequenciaSemanas}")();

test("bloco SEMANA existe", () => ok(bloco.length > 0));

test("diasCozinhados soma datas e usa a data antiga quando não há histórico", () => {
  deepEqual(diasCozinhados({ a: { datas: ["2026-11-23", "2026-11-24"] }, b: { data: "2026-11-24", vezes: 1 }, c: { estado: "pulada" } }),
    { "2026-11-23": 1, "2026-11-24": 2 });
  deepEqual(diasCozinhados({}), {});
  deepEqual(diasCozinhados({ a: { datas: ["2026-11-24", "2026-11-24"], data: "2026-11-24" } }), { "2026-11-24": 2 });
});

test("semanaAtual: segunda a domingo, com hoje marcado", () => {
  const s = semanaAtual({ "2026-11-23": 1, "2026-11-24": 2 }, "2026-11-24");
  equal(s.length, 7);
  deepEqual(s[0], { dia: "2026-11-23", rotulo: "seg", n: 1, hoje: false });
  equal(s[1].n, 2); equal(s[1].hoje, true);
  equal(s[6].dia, "2026-11-29"); equal(s[6].rotulo, "dom"); equal(s[5].rotulo, "sáb");
});

test("semanaAtual: domingo e virada de ano", () => {
  equal(semanaAtual({}, "2026-11-29")[0].dia, "2026-11-23");
  equal(semanaAtual({}, "2026-11-30")[0].dia, "2026-11-30");
  const v = semanaAtual({ "2027-01-01": 1 }, "2026-12-31");
  equal(v[0].dia, "2026-12-28"); equal(v[6].dia, "2027-01-03"); equal(v[4].n, 1); equal(v[3].hoje, true);
});

test("sequenciaSemanas", () => {
  equal(sequenciaSemanas({}, "2026-11-24"), 0);
  equal(sequenciaSemanas({ "2026-11-10": 1, "2026-11-20": 2, "2026-11-23": 1 }, "2026-11-24"), 3);
  equal(sequenciaSemanas({ "2026-11-10": 1, "2026-11-16": 1 }, "2026-11-24"), 2);
  equal(sequenciaSemanas({ "2026-11-10": 1, "2026-11-24": 1 }, "2026-11-24"), 1);
  equal(sequenciaSemanas({ "2026-11-10": 1 }, "2026-11-24"), 0);
  equal(sequenciaSemanas({ "2026-12-30": 1, "2027-01-05": 1 }, "2027-01-05"), 2);
});

test("revisão: aula pulada não conta como prato", () => {
  deepEqual(diasCozinhados({ a: { estado: "pulada", data: "2026-11-24" } }), {});
  deepEqual(diasCozinhados({ a: { estado: "pulada", data: "2026-11-20", datas: ["2026-11-24"], vezes: 1 } }), { "2026-11-24": 1 });
  deepEqual(diasCozinhados({ a: { estado: "feita", data: "2026-11-24", vezes: 1 } }), { "2026-11-24": 1 });
  deepEqual(diasCozinhados({ a: { data: "2026-11-24", datas: "x", vezes: 1 } }), { "2026-11-24": 1 });
  deepEqual(diasCozinhados({ a: null, b: { datas: [null, 3, "2026-11-24"] } }), { "2026-11-24": 1 });
});
