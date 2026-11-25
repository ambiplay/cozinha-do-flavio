// Testes da leitura de receitas próprias (formulário "Adicionar receita"). Uso: node --test testar-receita-propria.mjs
import { test } from "node:test";
import { deepEqual, equal, ok } from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("./cozinha-do-flavio.html", import.meta.url), "utf8");
const ini = html.indexOf("/*MINHA-INI*/"), fim = html.indexOf("/*MINHA-FIM*/");
const bloco = ini >= 0 && fim > ini ? html.slice(ini, fim) : "";
const { lerIngrediente, lerPasso, montarReceitaPropria, rpTextoIngrediente, rpLink } = new Function(
  bloco + "; return {lerIngrediente,lerPasso,montarReceitaPropria,rpTextoIngrediente,rpLink}")();

test("bloco MINHA existe", () => ok(bloco.length > 0));

test("lerIngrediente", () => {
  deepEqual(lerIngrediente("500 g de peito de frango"), { q: 500, u: "g", item: "peito de frango" });
  deepEqual(lerIngrediente("1 kg de batata"), { q: 1000, u: "g", item: "batata" });
  deepEqual(lerIngrediente("2 xícaras (chá) de arroz"), { q: 2, u: "xíc", item: "arroz" });
  deepEqual(lerIngrediente("1/2 colher de sopa de sal"), { q: 0.5, u: "c. sopa", item: "sal" });
  deepEqual(lerIngrediente("1 1/2 colher (chá) de açúcar"), { q: 1.5, u: "c. chá", item: "açúcar" });
  deepEqual(lerIngrediente("0,5 litro de leite"), { q: 500, u: "ml", item: "leite" });
  deepEqual(lerIngrediente("½ xícara de óleo"), { q: 0.5, u: "xíc", item: "óleo" });
  deepEqual(lerIngrediente("3 dentes de alho"), { q: 3, u: "dente", item: "alho" });
  deepEqual(lerIngrediente("2 ovos"), { q: 2, u: "", item: "ovos" });
  deepEqual(lerIngrediente("- Sal a gosto"), { q: null, u: "", item: "Sal a gosto" });
  deepEqual(lerIngrediente("200 gramas de queijo"), { q: 200, u: "g", item: "queijo" });
  deepEqual(lerIngrediente("2 colheres de sopa de manteiga"), { q: 2, u: "c. sopa", item: "manteiga" });
  deepEqual(lerIngrediente("1 gema"), { q: 1, u: "", item: "gema" });
  equal(lerIngrediente("   "), null);
});

test("lerPasso", () => {
  deepEqual(lerPasso("2. Doure o frango em fogo médio por 8 minutos."),
    { txt: "Doure o frango em fogo médio por 8 minutos.", fogo: 2, timer: 480 });
  equal(lerPasso("Asse por 1 hora e 10 min").timer, 4200);
  equal(lerPasso("Deixe 40 segundos").timer, 40);
  equal(lerPasso("• Corte a cebola").timer, null);
  equal(lerPasso("• Corte a cebola").txt, "Corte a cebola");
  equal(lerPasso("Corte a cebola").fogo, null);
  equal(lerPasso("Fogo alto até ferver").fogo, 3);
  equal(lerPasso("Cozinhe em fogo brando").fogo, 1);
  equal(lerPasso("Corte 2 cebolas").timer, null);
  equal(lerPasso(""), null);
});

test("montarReceitaPropria", () => {
  const base = { titulo: "Frango xadrez", minutos: "40", porcoes: "4",
    ingredientes: "500 g de frango\n\n  \n1 pimentão", passos: "Corte\nDoure 8 min", link: "youtube.com/watch?v=x" };
  const r = montarReceitaPropria(base);
  equal(r.ok, true);
  equal(r.receita.titulo, "Frango xadrez");
  equal(r.receita.ingredientes.length, 2);
  equal(r.receita.passos.length, 2);
  equal(r.receita.passos[1].timer, 480);
  equal(r.receita.porcoes, 4);
  equal(r.receita.minutos, 40);
  equal(r.receita.link, "https://youtube.com/watch?v=x");
  equal(r.receita.origem, "sua");
  deepEqual(r.receita.exige, []);
  deepEqual(r.receita.utensilios, []);
  equal(montarReceitaPropria({ ...base, link: "javascript:alert(1)" }).receita.link, "");
  equal(montarReceitaPropria({ ...base, link: "" }).receita.link, "");
  equal(montarReceitaPropria({ ...base, link: "http://site.com/a" }).receita.link, "http://site.com/a");
  equal(montarReceitaPropria({ ...base, titulo: " " }).erro, "Dê um nome para a receita.");
  equal(montarReceitaPropria({ ...base, ingredientes: "" }).erro, "Escreva pelo menos um ingrediente.");
  equal(montarReceitaPropria({ ...base, passos: "Só um" }).erro, "Escreva pelo menos dois passos, um por linha.");
  equal(montarReceitaPropria({ ...base, titulo: " " }).campo, "titulo");
  equal(montarReceitaPropria({ ...base, ingredientes: "" }).campo, "ingredientes");
  equal(montarReceitaPropria({ ...base, passos: "Só um" }).campo, "passos");
  equal(montarReceitaPropria({ ...base, minutos: "" }).receita.minutos, 30);
  equal(montarReceitaPropria({ ...base, minutos: "", passos: "Asse 50 min\nDeixe 10 min" }).receita.minutos, 60);
  equal(montarReceitaPropria({ ...base, porcoes: "" }).receita.porcoes, 3);
  equal(montarReceitaPropria({ ...base, porcoes: "99" }).receita.porcoes, 12);
});

test("editar: ingrediente volta a texto e é lido igual", () => {
  for (const i of [{ q: 500, u: "g", item: "frango" }, { q: 2, u: "c. sopa", item: "manteiga" },
    { q: 1, u: "c. chá", item: "sal" }, { q: 0.5, u: "xíc", item: "óleo" }, { q: 1500, u: "ml", item: "água" },
    { q: 3, u: "dente", item: "alho" }, { q: 2, u: "", item: "ovos" }, { q: null, u: "", item: "Sal a gosto" }])
    deepEqual(lerIngrediente(rpTextoIngrediente(i)), i);
  equal(rpTextoIngrediente({ q: 1, u: "dente", item: "alho" }), "1 dente de alho");
  equal(rpTextoIngrediente({ q: 0.5, u: "xíc", item: "óleo" }), "0,5 xícara de óleo");
});

test("revisão: números mistos e milhar", () => {
  deepEqual(lerIngrediente("1 ½ xícara de farinha"), { q: 1.5, u: "xíc", item: "farinha" });
  deepEqual(lerIngrediente("1½ xícara de farinha"), { q: 1.5, u: "xíc", item: "farinha" });
  deepEqual(lerIngrediente("2½ kg de batata"), { q: 2500, u: "g", item: "batata" });
  deepEqual(lerIngrediente("1 e 1/2 xícara de leite"), { q: 1.5, u: "xíc", item: "leite" });
  deepEqual(lerIngrediente("1.000 g de farinha"), { q: 1000, u: "g", item: "farinha" });
  deepEqual(lerIngrediente("1.5 kg de carne"), { q: 1500, u: "g", item: "carne" });
  deepEqual(lerIngrediente("1/0 xícara de x"), { q: null, u: "", item: "1/0 xícara de x" });
});

test("revisão: timer com 1h30", () => {
  equal(lerPasso("Asse por 1h30min").timer, 5400);
  equal(lerPasso("Asse por 1h30").timer, 5400);
  equal(lerPasso("Asse por 2h").timer, 7200);
});

test("revisão: linha só com marcador é ignorada", () => {
  const r = montarReceitaPropria({ titulo: "X", ingredientes: "-\n1 ovo\n•", passos: "1.\nCorte\n2.\nMexa\n3", link: "" });
  equal(r.receita.ingredientes.length, 1);
  deepEqual(r.receita.passos.map(p => p.txt), ["Corte", "Mexa"]);
  equal(montarReceitaPropria({ titulo: "X", ingredientes: "1 ovo", passos: "1.\n2.", link: "" }).ok, false);
});

test("revisão: link só http/https mesmo vindo de fora", () => {
  equal(rpLink("JAVASCRIPT:alert(1)"), "");
  equal(rpLink(" javascript:alert(1)"), "");
  equal(rpLink(undefined), "");
});

test("pequenos: timer acima de 4 horas fica sem timer", () => {
  equal(lerPasso("Deixe de molho por 24 horas").timer, null);
  equal(lerPasso("Asse por 4 horas").timer, 14400);
});

test("pequenos: faixa '2 a 3' usa o maior", () => {
  deepEqual(lerIngrediente("2 a 3 tomates"), { q: 3, u: "", item: "tomates" });
  deepEqual(lerIngrediente("1 ou 2 dentes de alho"), { q: 2, u: "dente", item: "alho" });
  deepEqual(lerIngrediente("2 a 3 xícaras de farinha"), { q: 3, u: "xíc", item: "farinha" });
});

test("pequenos: '3/4 de xícara' reconhece a unidade", () => {
  deepEqual(lerIngrediente("3/4 de xícara de açúcar"), { q: 0.75, u: "xíc", item: "açúcar" });
  deepEqual(lerIngrediente("1/2 de colher de sopa de sal"), { q: 0.5, u: "c. sopa", item: "sal" });
  deepEqual(lerIngrediente("2 de abril"), { q: 2, u: "", item: "abril" });
});

test("pequenos: receita grande demais avisa em vez de cortar", () => {
  const base = { titulo: "X", ingredientes: "1 ovo", passos: "Corte\nMexa", link: "" };
  const muitos = n => Array.from({ length: n }, (_, i) => `Passo ${i + 1}`).join("\n");
  equal(montarReceitaPropria({ ...base, ingredientes: muitos(41) }).erro, "Use no máximo 40 ingredientes.");
  equal(montarReceitaPropria({ ...base, ingredientes: muitos(40) }).ok, true);
  equal(montarReceitaPropria({ ...base, passos: muitos(31) }).erro, "Use no máximo 30 passos.");
  equal(montarReceitaPropria({ ...base, passos: muitos(30) }).ok, true);
  equal(montarReceitaPropria({ ...base, ingredientes: "x".repeat(121) }).erro, "Um ingrediente passou de 120 letras. Divida em duas linhas.");
  equal(montarReceitaPropria({ ...base, passos: "Corte\n" + "x".repeat(401) }).erro, "Um passo passou de 400 letras. Divida em dois passos.");
  equal(montarReceitaPropria({ ...base, titulo: "x".repeat(81) }).erro, "O nome pode ter no máximo 80 letras.");
});
