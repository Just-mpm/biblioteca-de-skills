/* gera a lista de capítulos do YouTube a partir do index.html compilado.
   Cada capítulo é uma cena escolhida; o tempo vem do data-start dela. */
import fs from "node:fs";

/* Um capítulo por bloco do roteiro, ancorado na cena que abre o bloco.
   A lista é do SEU vídeo: cada item é ["id-da-cena", "título do capítulo"].
   Enquanto estiver vazia, o script lista as cenas do build para você escolher. */
const CHAPTERS = [
  // ["s01", "A cena que abre o vídeo"],
  // ["s05", "O primeiro ponto de virada"],
];

if (!fs.existsSync("index.html")) {
  console.error(
    "index.html não existe: rode `node build/build.js montagem/<slug>.js` antes de gerar os capítulos.",
  );
  process.exit(1);
}

const html = fs.readFileSync("index.html", "utf8");
const filme = /<title>([^<]*)<\/title>/.exec(html)?.[1]?.trim() || "(sem título)";
const cenas = new Map();
const re = /id="(s\d+)"[\s\S]{0,400}?data-start="([\d.]+)"[\s\S]{0,140}?data-duration="([\d.]+)"/g;
let m;
while ((m = re.exec(html))) cenas.set(m[1], { inicio: +m[2], dur: +m[3] });

const hhmmss = (t) => {
  const mm = Math.floor(t / 60);
  const ss = Math.floor(t % 60);
  return `${mm}:${String(ss).padStart(2, "0")}`;
};

if (!cenas.size) {
  console.error("index.html não tem cenas compiladas: rode `node build/build.js montagem/<slug>.js` antes.");
  process.exit(1);
}

if (!CHAPTERS.length) {
  /* lista vazia: mostra o material para o autor escolher os cortes */
  console.log(`Filme: ${filme}\n`);
  console.log("CHAPTERS está vazia. Cenas do build atual:\n");
  for (const [id, c] of cenas) {
    console.log(`  ${hhmmss(c.inicio)}  ${id}  (${c.dur.toFixed(1)}s)`);
  }
  console.log('\nDeclare em ferramentas/capitulos.js: [["s05", "Título do capítulo"], ...]');
  process.exit(0);
}

const linhas = [];
let anterior = -1;
let fim = 0;
for (const [id, titulo] of CHAPTERS) {
  const c = cenas.get(id);
  if (!c) {
    console.log(`! cena ${id} não existe no build`);
    continue;
  }
  const inicio = Math.floor(c.inicio);
  /* o primeiro capítulo é sempre 0:00 — não tem anterior para comparar */
  if (anterior >= 0 && inicio - anterior < 10)
    console.log(`! capítulo "${titulo}" tem menos de 10 s`);
  if (inicio <= anterior) console.log(`! capítulo "${titulo}" fora de ordem`);
  anterior = inicio;
  linhas.push(`${hhmmss(inicio)} ${titulo}`);
  fim = Math.max(fim, c.inicio + c.dur);
}

const ultima = [...cenas.values()].at(-1);
console.log(`Filme: ${filme}`);
console.log(linhas.join("\n"));
if (linhas.length) console.log(`\nfilme: ${hhmmss(ultima.inicio + ultima.dur)} · ${linhas.length} capítulos`);

