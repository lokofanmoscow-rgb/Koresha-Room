// Blue ink, hand-lettered on a piece of ruled paper.
const { Resvg } = require("@resvg/resvg-js");
const { writeFileSync } = require("node:fs");
const strokes = {
  Н: [70, "M9 5Q6 48 8 86M60 2L58 85M4 47Q35 41 65 42"],
  а: [51, "M40 43C24 18 2 52 6 76Q10 96 30 77L40 55M41 32Q37 91 47 84"],
  с: [45, "M38 43C23 13 -5 61 10 81Q20 95 39 74"],
  л: [54, "M0 85C20 82 13 44 24 33C30 28 39 37 40 56L48 85"],
  у: [49, "M4 34C4 60 17 106 40 50M42 32C42 88 34 127 10 113Q2 109 1 101"],
  ч: [50, "M5 34C6 52 -1 74 39 58M41 31L40 86"],
  й: [53, "M6 35C0 109 23 93 43 40L44 86 M10 7Q22 25 36 5"],
  о: [48, "M29 33C2 30 -5 89 21 86C46 86 48 31 25 33"],
  к: [50, "M6 33L6 86M41 31L9 58Q23 50 44 85"],
  н: [51, "M6 33L7 85M42 32L42 85M6 60L43 56"],
  и: [51, "M6 34C2 112 26 88 42 37L43 85"],
  я: [49, "M39 85L39 34C6 24 -13 68 35 62M25 62L3 86"],
  С: [67, "M55 15C37 -16 2 22 6 61C8 88 35 96 55 74"],
  В: [65, "M8 6L10 84M3 9C54 -15 76 31 16 42C78 29 69 95 8 84"],
  О: [71, "M35 6C-1 7 -6 92 34 86C72 83 72 2 32 5"],
  " ": [28, ""],
};
function line(text, y, angle) {
  let x = 0;
  const paths = Array.from(text, (ch, i) => {
    const [advance, d] = strokes[ch];
    const pos = x;
    x += advance + 4;
    return d
      ? `<path transform="translate(${pos} ${2 * Math.sin(i * 1.7)}) rotate(${2.5 * Math.cos(i)})" d="${d}"/>`
      : "";
  });
  return `<g transform="translate(${536 - x / 2} ${y}) rotate(${angle}) skewX(-9)">${paths.join("")}</g>`;
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="640">
<rect width="1024" height="640" fill="#fff6d8"/>
<path stroke="#b6c8c0" stroke-width="3" d="M0 87H1024M0 236H1024M0 385H1024M0 534H1024"/>
<path stroke="#ea9a87" stroke-width="4" d="M70 0V640"/>
<g fill="none" stroke="#1b2b55" stroke-linecap="round" stroke-linejoin="round" stroke-width="8.5">
${line("На случай", 144, -1.1)}${line("окончания СВО", 292, -0.6)}
</g></svg>`;
writeFileSync("docs/art/note.png", new Resvg(svg).render().asPng());
