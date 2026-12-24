// Copia o pdf.js (módulo principal e worker) para public/pdfjs/.
// O visualizador da biblioteca carrega esses arquivos direto do browser: a
// versão empacotada pelo webpack travava ao abrir o documento. Roda antes de
// `next dev` e `next build`, então a cópia sempre acompanha a versão instalada.
import { copyFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const build = dirname(require.resolve("pdfjs-dist/build/pdf.min.mjs"));
const target = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "pdfjs");

mkdirSync(target, { recursive: true });
for (const file of ["pdf.min.mjs", "pdf.worker.min.mjs"]) {
  copyFileSync(join(build, file), join(target, file));
}
console.log("[pdfjs] copiado para public/pdfjs");
