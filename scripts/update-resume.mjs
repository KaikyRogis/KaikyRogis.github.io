/**
 * Gera o PDF do currículo com o tempo na Stage Sistemas calculado no dia do
 * build. O arquivo em `resume/` é o currículo sem esse tempo escrito.
 */
import { readFile, writeFile } from "node:fs/promises";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const BASE_FILE = "resume/curriculo-base.pdf";
const OUTPUT_FILE = "public/Currículo - Kaiky Rogis Vieira De Jesus.pdf";
const STAGE_START = { year: 2024, month: 9 };
const LABEL = { right: 558.2, baseline: 430.35, size: 7.55 };

/** Conta o mês de entrada e o atual, como nas outras experiências do currículo. */
function countMonths(start, today) {
  return (
    (today.getFullYear() - start.year) * 12 +
    (today.getMonth() + 1 - start.month) +
    1
  );
}

function formatDuration(totalMonths) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const yearsText = `${years} ${years === 1 ? "ano" : "anos"}`;
  if (months === 0) return yearsText;
  return `${yearsText} e ${months} ${months === 1 ? "mês" : "meses"}`;
}

const document = await PDFDocument.load(await readFile(BASE_FILE));
const font = await document.embedFont(StandardFonts.HelveticaOblique);
const duration = formatDuration(countMonths(STAGE_START, new Date()));

document.getPage(0).drawText(duration, {
  x: LABEL.right - font.widthOfTextAtSize(duration, LABEL.size),
  y: LABEL.baseline,
  size: LABEL.size,
  font,
  color: rgb(0.29, 0.333, 0.408),
});

await writeFile(OUTPUT_FILE, await document.save());
console.log(`Currículo gerado: Stage Sistemas, ${duration}.`);
