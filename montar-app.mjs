// Monta o app instalável (PWA) em app/ a partir de cozinha-do-flavio.html.
// Uso: node montar-app.mjs   → depois publique a pasta app/ (veja o README).
// app/ é gerada: não edite nada lá dentro à mão.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";

const raiz = new URL("./", import.meta.url);
const ler = (p) => readFileSync(new URL(p, raiz));
const fonte = ler("cozinha-do-flavio.html").toString("utf8");

const ARQUIVOS = {
  "fontes/figtree.woff2": "app-fontes/figtree.woff2",
  "fontes/young-serif.woff2": "app-fontes/young-serif.woff2",
  "icone-192.png": "app-fontes/icone-192.png",
  "icone-512.png": "app-fontes/icone-512.png",
  "icone-maskable-512.png": "app-fontes/icone-maskable-512.png",
};
const h = createHash("sha256").update(fonte);
for (const o of Object.values(ARQUIVOS)) h.update(ler(o));
const versao = h.digest("hex").slice(0, 10);

// O fragmento usa Google Fonts; o app usa as cópias locais.
const corpo = fonte.replace(/<link[^>]+fonts\.googleapis\.com[^>]*>\s*/g, "");
if (/fonts\.googleapis/.test(corpo)) throw new Error("ainda há link do Google Fonts");

const VERDE = "#1d5a42", FUNDO = "#eef2ec";
const index = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="${VERDE}">
<meta name="description" content="Curso de cozinha passo a passo, com receitas e um ajudante que funciona sem internet.">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icone-192.png" type="image/png">
<link rel="apple-touch-icon" href="icone-192.png">
<style>
@font-face{font-family:"Figtree";font-style:normal;font-weight:400 800;font-display:swap;src:url(fontes/figtree.woff2) format("woff2")}
@font-face{font-family:"Young Serif";font-style:normal;font-weight:400;font-display:swap;src:url(fontes/young-serif.woff2) format("woff2")}
</style>
</head>
<body>
${corpo}
<script>
// Guarda o app no aparelho para abrir sem internet. Versão ${versao}.
if("serviceWorker" in navigator&&location.protocol!=="file:")addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
</script>
</body>
</html>
`;

const manifest = {
  name: "Cozinha do Flavio",
  short_name: "Cozinha",
  description: "Curso de cozinha passo a passo, com um ajudante que funciona sem internet.",
  lang: "pt-BR",
  start_url: "./",
  scope: "./",
  display: "standalone",
  orientation: "portrait",
  background_color: FUNDO,
  theme_color: VERDE,
  icons: [
    { src: "icone-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "icone-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    { src: "icone-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
  ],
};

const lista = ["./", "index.html", "manifest.webmanifest", ...Object.keys(ARQUIVOS)];
const sw = `// Gerado por montar-app.mjs. Guarda tudo no aparelho e responde primeiro do que está guardado.
const VERSAO="cozinha-${versao}";
const ARQUIVOS=${JSON.stringify(lista)};
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("cozinha-")&&k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(VERSAO).then(async c=>{
    const achou=await c.match(r,{ignoreSearch:true})||(r.mode==="navigate"?await c.match("index.html"):null);
    if(achou)return achou;
    try{return await fetch(r)}catch{return new Response("Sem internet.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}})}
  }));
});
`;

const saida = new URL("./app/", raiz);
rmSync(saida, { recursive: true, force: true });
mkdirSync(new URL("fontes/", saida), { recursive: true });
writeFileSync(new URL("index.html", saida), index);
writeFileSync(new URL("manifest.webmanifest", saida), JSON.stringify(manifest, null, 2));
writeFileSync(new URL("sw.js", saida), sw);
for (const [destino, origem] of Object.entries(ARQUIVOS)) copyFileSync(new URL(origem, raiz), new URL(destino, saida));
writeFileSync(new URL(".nojekyll", saida), "");
console.log(`app/ montado, versão ${versao}`);
