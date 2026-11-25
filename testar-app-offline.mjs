// Teste real do app instalável: online → atualização → sem internet, com o progresso salvo.
// Precisa do Edge e do Python instalados. Uso: node montar-app.mjs && node testar-app-offline.mjs
import { spawn } from "node:child_process";
import { cpSync, readFileSync, writeFileSync, mkdirSync, mkdtempSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const APP = fileURLToPath(new URL("./app/", import.meta.url));
const W = mkdtempSync(path.join(os.tmpdir(), "cozinha-teste-"));
const SITE = path.join(W, `site-${Date.now()}`), PROF = path.join(W, `perfil-cdp-${Date.now()}`);
cpSync(APP, SITE, { recursive: true });
mkdirSync(PROF, { recursive: true });
const PORTA = 8767, URL_APP = `http://127.0.0.1:${PORTA}/`;
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
let srv = null;
const sobe = () => { srv = spawn("python", ["-m", "http.server", String(PORTA), "-d", SITE, "--bind", "127.0.0.1"], { stdio: "ignore" }); return espera(1500); };
const desce = async () => { srv.kill(); await espera(800); };

const edge = spawn("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  ["--headless=new", `--user-data-dir=${PROF}`, "--remote-debugging-port=9333", "--no-first-run", "about:blank"], { stdio: "ignore" });
// Fecha o Edge pelo próprio Edge (Browser.close). Matar o processo deixa abas "Minha Cozinha"
// fantasmas no Alt+Tab do Windows; só mata se ele não fechar em 10 segundos.
let fechando = null;
const fecharEdge = () => fechando || (fechando = (async () => {
  try { const v = await (await fetch("http://127.0.0.1:9333/json/version")).json(); const b = new WebSocket(v.webSocketDebuggerUrl);
    await new Promise((r, x) => { b.addEventListener("open", r); b.addEventListener("error", x); }); b.send(JSON.stringify({ id: 1, method: "Browser.close" })); } catch {}
  for (let i = 0; i < 40 && edge.exitCode === null; i++) await espera(250);
  if (edge.exitCode === null) { console.error("O Edge não fechou sozinho; encerrado à força."); edge.kill(); }
  if (srv && srv.exitCode === null) srv.kill();
})());
const aborta = async (e) => { console.error(e); await fecharEdge(); process.exit(1); };
process.on("uncaughtException", aborta);
process.on("unhandledRejection", aborta);
for (const s of ["SIGINT", "SIGTERM", "SIGBREAK"]) process.on(s, () => aborta(`interrompido (${s})`));
let alvo;
for (let i = 0; i < 40 && !alvo; i++) { await espera(250); try { alvo = (await (await fetch("http://127.0.0.1:9333/json/list")).json()).find((t) => t.type === "page"); } catch {} }
const ws = new WebSocket(alvo.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const avalia = async (expr) => (await cdp("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
const abre = async (rotulo) => {
  await cdp("Page.navigate", { url: URL_APP }); await espera(3500);
  const r = await avalia(`(async()=>{await document.fonts.ready;return {app:!!document.getElementById("nav"),v2:!!document.getElementById("MARCA-V2"),sw:!!navigator.serviceWorker.controller,
    fontes:[...document.fonts].filter(f=>f.status==="loaded").map(f=>f.family.replace(/"/g,"")).join("|"),caches:(await caches.keys()).join(","),progresso:localStorage.getItem("cozinha-teste")}})()`);
  console.log(rotulo.padEnd(28), JSON.stringify(r)); return r;
};
await cdp("Page.enable"); await cdp("Runtime.enable");
const falhas = [];
const confere = (ok, msg) => { if (!ok) falhas.push(msg); };

await sobe();
await abre("1. primeira visita");
await avalia(`localStorage.setItem("cozinha-teste","salvo")`);
let r = await abre("2. segunda visita");
confere(r?.app && r?.sw, "app não ficou sob o service worker");

await desce();
r = await abre("3. sem internet (v1)");
confere(r?.app, "não abriu sem internet");

// deploy de uma versão nova
writeFileSync(path.join(SITE, "index.html"), readFileSync(path.join(SITE, "index.html"), "utf8").replace("</body>", '<p id="MARCA-V2" hidden>v2</p></body>'));
writeFileSync(path.join(SITE, "sw.js"), readFileSync(path.join(SITE, "sw.js"), "utf8").replace('const VERSAO="cozinha-', 'const VERSAO="cozinha-v2-'));
await sobe();
await abre("4. v2 no ar, 1a visita");
r = await abre("5. v2 no ar, 2a visita");
confere(r?.v2, "a versão nova não chegou na 2a visita");
confere(r?.progresso === "salvo", "o progresso sumiu na atualização");

await desce();
r = await abre("6. sem internet (v2)");
confere(r?.app && r?.v2, "sem internet depois da atualização não abriu a v2");
confere(r?.progresso === "salvo", "o progresso sumiu");
confere(/Figtree/.test(r?.fontes) && /Young Serif/.test(r?.fontes), "as fontes não carregaram sem internet");

ws.close(); await fecharEdge();
console.log(falhas.length ? "FALHOU:\n- " + falhas.join("\n- ") : "OK: abre sem internet, atualiza e mantém o progresso");
process.exit(falhas.length ? 1 : 0);
