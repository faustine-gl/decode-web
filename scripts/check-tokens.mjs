import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "app");
const skipDir = new Set(["node_modules", ".next"]);
const allow = [path.normalize("themes/"), path.normalize("content/club-ligne/catalogue.ts")];
const hex = /#[0-9a-fA-F]{3,8}\b/;
const couleur = /\brgba?\(|\bhsla?\(/;
const rayon = /border-radius:\s*\d+px/;
const police = /font-family:\s*["']/;
const google = /fonts\.googleapis\.com|fonts\.gstatic\.com/;

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (skipDir.has(name)) continue;
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(css|tsx?|jsx?|mjs)$/.test(name)) out.push(full);
  }
  return out;
}

const fautes = [];
for (const file of walk(root)) {
  const rel = path.relative(root, file);
  const texte = readFileSync(file, "utf8");
  if (google.test(texte)) fautes.push(`${rel} : police distante`);
  if (allow.some((prefixe) => rel === prefixe || rel.startsWith(prefixe))) continue;
  if (hex.test(texte)) fautes.push(`${rel} : hex hors thème`);
  if (couleur.test(texte)) fautes.push(`${rel} : rgb/hsl hors thème`);
  if (rayon.test(texte)) fautes.push(`${rel} : rayon en px hors thème`);
  if (police.test(texte)) fautes.push(`${rel} : nom de police hors thème`);
}

if (fautes.length) {
  console.error(fautes.join("\n"));
  process.exit(1);
}

console.log("jetons : aucun hex, rgb, rayon ou police hors des thèmes");
