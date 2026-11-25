// Verifica o conteúdo do curso dentro de cozinha-do-flavio.html.
// Uso: node verificar-conteudo.mjs
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("./cozinha-do-flavio.html", import.meta.url), "utf8");
const m = html.match(/\/\*CONTEUDO-INI\*\/([\s\S]*?)\/\*CONTEUDO-FIM\*\//);
if (!m) { console.error("FALHOU: bloco de conteúdo não encontrado"); process.exit(1); }

const { TECNICAS, MODULOS, AULAS, LIVRO, RU, escalar } =
  new Function(m[1] + "\n;return {TECNICAS,MODULOS,AULAS,LIVRO,RU,escalar}")();

const erros = [];
const falha = (msg) => erros.push(msg);

if (MODULOS.length !== 11) falha(`MODULOS tem ${MODULOS.length} itens, esperado 11`);

function checarReceita(r, onde, porcoesLivres = false) {
  if (!r || !r.titulo) return falha(`${onde}: receita sem título`);
  if (porcoesLivres ? !(Number.isInteger(r.porcoes) && r.porcoes >= 1 && r.porcoes <= 12) : r.porcoes !== 3) falha(`${onde}: porção base inválida (${r.porcoes})`);
  if (!(r.minutos > 0)) falha(`${onde}: sem minutos`);
  if (!Array.isArray(r.ingredientes) || !r.ingredientes.length) falha(`${onde}: sem ingredientes`);
  if (!Array.isArray(r.passos) || r.passos.length < 2) falha(`${onde}: menos de 2 passos`);
  for (const i of r.ingredientes || []) {
    if (!i.item) falha(`${onde}: ingrediente sem nome`);
    if (i.q !== null && !(typeof i.q === "number" && i.q > 0)) falha(`${onde}: quantidade inválida em ${i.item}`);
  }
  for (const p of r.passos || []) {
    if (!p.txt) falha(`${onde}: passo sem texto`);
    if (![null, 1, 2, 3].includes(p.fogo)) falha(`${onde}: fogo inválido (${p.fogo})`);
    if (p.timer !== null && !(Number.isInteger(p.timer) && p.timer > 0)) falha(`${onde}: timer inválido`);
    if (p.fogo && !p.pronto) falha(`${onde}: passo no fogo sem sinal de pronto: "${p.txt.slice(0, 50)}"`);
    // As porções mudam: um passo não pode dizer "3 colheres do azeite" quando a lista já mostra outra quantidade.
    if (!r.inteira && /\b(\d+|uma|duas|três|meia)\s+colher(es)?( de (sopa|chá|sobremesa))? (do |de |da )?(azeite|óleo|sal|açúcar|manteiga)\b/i.test(p.txt))
      falha(`${onde}: passo com quantidade fixa de ingrediente da lista: "${p.txt.slice(0, 60)}"`);
  }
  for (const t of r.exige || []) if (!TECNICAS[t]) falha(`${onde}: exige técnica inexistente "${t}"`);
}

const ensinadas = new Set();
const ids = new Set();
for (const mod of MODULOS) {
  if (!mod.titulo || !mod.resumo) falha(`${mod.id}: sem título ou resumo`);
  for (const id of mod.aulas) {
    const a = AULAS[id];
    if (!a) { falha(`${mod.id}: aula "${id}" não existe`); continue; }
    if (ids.has(id)) falha(`id repetido: ${id}`);
    ids.add(id);
    if (a.modulo !== mod.id) falha(`${id}: módulo errado`);
    if (!a.ideia) falha(`${id}: sem ideia`);
    if (!a.observar?.length) falha(`${id}: sem "o que observar"`);
    if (!a.erros?.length) falha(`${id}: sem "se der errado"`);
    if (!a.ensina?.length) falha(`${id}: não ensina nenhuma técnica`);
    for (const t of a.ensina || []) { if (!TECNICAS[t]) falha(`${id}: ensina técnica inexistente "${t}"`); ensinadas.add(t); }
    checarReceita(a.receita, id);
  }
}
if (Object.keys(AULAS).length !== ids.size) falha("há aulas fora de qualquer módulo");

for (const r of LIVRO) {
  if (ids.has(r.id)) falha(`id repetido: ${r.id}`);
  ids.add(r.id);
  checarReceita(r, r.id);
  if (!r.exige?.length) falha(`${r.id}: receita do livro sem técnicas exigidas`);
  if (!(r.erros?.length >= 2) || r.erros.some((x) => !x.problema || !x.conserto)) falha(`${r.id}: receita do livro sem pelo menos dois problemas próprios em "Deu problema?"`);
}

// Só cobra técnicas ensinadas quando os onze módulos já têm aulas.
const completo = MODULOS.every((x) => x.aulas.length);
if (completo) {
  for (const t of Object.keys(TECNICAS)) if (!ensinadas.has(t)) falha(`técnica "${t}" não é ensinada em nenhuma aula`);
  for (const r of LIVRO) for (const t of r.exige) if (!ensinadas.has(t)) falha(`${r.id}: exige "${t}", que nenhuma aula ensina`);
}

// Livro do RU UFRN: sempre aberto, com as porções do livro, a página de origem e ajuda própria.
if (RU.length !== 60) falha(`RU tem ${RU.length} receitas, esperado 60`);
for (const r of RU) {
  if (ids.has(r.id)) falha(`id repetido: ${r.id}`);
  ids.add(r.id);
  checarReceita(r, r.id, true);
  if (r.exige.length) falha(`${r.id}: receita do RU não pode exigir técnica`);
  if (!(r.fonte && r.fonte.pag > 0)) falha(`${r.id}: sem página do livro`);
  if (!["pratos", "lanches", "doces"].includes(r.grupo)) falha(`${r.id}: grupo inválido`);
  if (!(r.erros?.length >= 2) || r.erros.some((x) => !x.problema || !x.conserto)) falha(`${r.id}: sem pelo menos dois problemas próprios`);
}

const texto = JSON.stringify({ MODULOS, AULAS, LIVRO, RU });
const porco = texto.match(/\bporcos?\b|bacon|presunto|calabresa|banha|lingui[cç]a|toucinho|torresmo|pernil|lombo|salame|mortadela|salsicha/i);
if (porco) falha(`ingrediente de porco no conteúdo: "${porco[0]}"`);

const casos = [[1, 1, 3, "⅓"], [1, 6, 3, "2"], [1.5, 3, 3, "1½"], [null, 6, 3, ""], [2, 3, 3, "2"], [1, 2, 3, "⅔"]];
for (const [q, p, b, esperado] of casos) {
  const r = escalar(q, p, b);
  if (r !== esperado) falha(`escalar(${q},${p},${b}) deu "${r}", esperado "${esperado}"`);
}

// validarReceita: o filtro das receitas que vêm do Claude.
const v = html.match(/\/\*VALIDAR-INI\*\/([\s\S]*?)\/\*VALIDAR-FIM\*\//);
if (!v) falha("bloco validarReceita não encontrado");
else {
  const sabidas = new Set(["organizar", "fogo", "refogar"]);
  const validarReceita = new Function("TECNICAS", "tecnicasSabidas", v[1] + "\n;return validarReceita")(TECNICAS, () => sabidas);
  const boa = { titulo: "Teste", minutos: 20, exige: ["refogar"], ingredientes: [{ q: 1, u: "", item: "cebola" }], utensilios: ["Panela"], passos: [{ txt: "Pique.", fogo: null, timer: null }, { txt: "Refogue.", fogo: 2, timer: 120, pronto: "macia" }] };
  const troca = (o) => ({ ...boa, ...o });
  if (!validarReceita(boa)) falha("validarReceita recusou uma receita boa");
  if (validarReceita(boa)?.porcoes !== 3) falha("validarReceita não fixou a porção em 3");
  const ruins = {
    "objeto vazio": {},
    "nulo": null,
    "texto": "receita",
    "sem título": troca({ titulo: "" }),
    "com bacon": troca({ ingredientes: [{ q: 100, u: "g", item: "bacon em cubos" }] }),
    "porco no passo": troca({ passos: [{ txt: "Frite a linguiça.", fogo: 2 }, { txt: "Sirva.", fogo: null }] }),
    "técnica não concluída": troca({ exige: ["selar"] }),
    "técnica inventada": troca({ exige: ["flambar"] }),
    "fogo inválido": troca({ passos: [{ txt: "A", fogo: 5 }, { txt: "B", fogo: null }] }),
    "um passo só": troca({ passos: [{ txt: "A", fogo: null }] }),
    "sem ingredientes": troca({ ingredientes: [] }),
  };
  for (const [nome, o] of Object.entries(ruins)) if (validarReceita(o) !== null) falha(`validarReceita aceitou: ${nome}`);
  if (validarReceita(troca({ titulo: "Arroz para 3 porções" })) === null) falha('validarReceita recusou a palavra "porções"');
}

// Ajudante: a ajuda offline. Tudo o que ele diz foi escrito antes e é conferido aqui.
const aj = html.match(/\/\*AJUDANTE-INI\*\/([\s\S]*?)\/\*AJUDANTE-FIM\*\//);
if (!aj) falha("bloco do Ajudante não encontrado");
else {
  const PORCO = /\bporcos?\b|su[ií]n[oa]|bacon|presunto|calabresa|\bbanha\b|lingui[cç]a|toucinho|torresmo|pernil|\blombo\b|salame|mortadela|salsicha|pancet+a|costelinha/i;
  let AJ;
  try {
    AJ = new Function("TECNICAS", "AULAS", "LIVRO", "PORCO", "validarReceita", aj[1] +
      "\n;return {PERGUNTAS,TROCAS:typeof TROCAS==='undefined'?[]:TROCAS,EQUIPAMENTO:typeof EQUIPAMENTO==='undefined'?[]:EQUIPAMENTO}")(TECNICAS, AULAS, LIVRO, PORCO, () => null);
  } catch (e) { falha("bloco do Ajudante não roda: " + e.message); }
  if (AJ) {
    const p = JSON.stringify(AJ.PERGUNTAS) + JSON.stringify(AJ.TROCAS) + JSON.stringify(AJ.EQUIPAMENTO.map((e) => ({ ...e })));
    const pm = p.match(PORCO);
    if (pm) falha(`Ajudante fala de porco: "${pm[0]}"`);
    AJ.PERGUNTAS.forEach((q, i) => {
      if (!q.p || !q.r) falha(`PERGUNTAS[${i}] sem pergunta ou resposta`);
      if (q.aula && !AULAS[q.aula]) falha(`PERGUNTAS[${i}] aponta para aula inexistente "${q.aula}"`);
      const frases = (q.r || "").split(/[.!?](\s|$)/).filter((x) => x && x.trim()).length;
      if (frases > 4) falha(`PERGUNTAS[${i}] tem ${frases} frases (máximo 4): ${q.p}`);
    });
    const nomes = [...Object.values(AULAS).map((a) => a.receita), ...LIVRO].flatMap((r) => r.ingredientes.map((i) => i.item));
    for (const t of AJ.TROCAS) {
      const re = new RegExp(t.item, "i");
      if (!nomes.some((n) => re.test(n))) falha(`TROCAS: "${t.item}" não aparece em nenhuma receita`);
    }
  }
}

if (erros.length) { console.error("FALHOU:\n- " + erros.join("\n- ")); process.exit(1); }
console.log(`conteúdo ok: ${MODULOS.filter((x) => x.aulas.length).length} módulos com aulas, ${ids.size - LIVRO.length - RU.length} aulas, ${LIVRO.length} receitas no livro, ${RU.length} do RU UFRN, ${Object.keys(TECNICAS).length} técnicas`);
