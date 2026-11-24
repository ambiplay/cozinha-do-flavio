// Publica o app instalável no GitHub Pages.
// Monta app/, copia para ../cozinha-do-flavio-app (repositório público só com o app), faz commit e push.
// Uso: node publicar-app.mjs
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const destino = path.resolve(aqui, "..", "cozinha-do-flavio-app");
const roda = (cmd, args, cwd = aqui) => execFileSync(cmd, args, { cwd, stdio: "inherit" });

roda("node", ["verificar-conteudo.mjs"]);
roda("node", ["--test", "testar-ajudante.mjs", "testar-receita-propria.mjs", "testar-livro.mjs", "testar-semana.mjs"]);
roda("node", ["montar-app.mjs"]);

if (!existsSync(path.join(destino, ".git"))) roda("git", ["clone", "https://github.com/ambiplay/cozinha-do-flavio-app.git", destino], path.dirname(destino));
for (const f of readdirSync(destino)) if (f !== ".git" && f !== "README.md") rmSync(path.join(destino, f), { recursive: true, force: true });
cpSync(path.join(aqui, "app"), destino, { recursive: true });
if (!existsSync(path.join(destino, "README.md"))) writeFileSync(path.join(destino, "README.md"),
  "# Minha Cozinha (app)\n\nO app instalável do curso, gerado automaticamente. Não edite aqui: o código-fonte fica em outro repositório.\n\nAbra https://ambiplay.github.io/cozinha-do-flavio-app/ no Chrome do celular e toque em \"Adicionar à tela inicial\".\n");

roda("git", ["add", "-A"], destino);
const mudou = execFileSync("git", ["status", "--porcelain"], { cwd: destino, encoding: "utf8" }).trim();
if (!mudou) { console.log("Nada mudou: o app publicado já é esta versão."); process.exit(0); }
roda("git", ["commit", "-m", "Atualiza o app"], destino);
roda("git", ["push"], destino);
console.log("Publicado. Em 1 ou 2 minutos: https://ambiplay.github.io/cozinha-do-flavio-app/");
