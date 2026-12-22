// Transparent artwork for the room's fir sprays, baubles and ceramic bowl.
const fs = require("node:fs");
const { Resvg } = require("@resvg/resvg-js");
function write(name, w, h, content) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${content}</svg>`;
  fs.writeFileSync(`docs/art/${name}.png`, new Resvg(svg).render().asPng());
}
const star = (x, y, s) =>
  `<path fill="#ffe59e" transform="translate(${x} ${y}) scale(${s})" d="M0 -19 Q2 -2 14 0 Q2 2 0 19 Q-2 2 -14 0 Q-2 -2 0 -19"/>`;
write(
  "only",
  768,
  512,
  `
<path fill="#ffd47a" d="M0 81H768V90H0ZM0 422H768V431H0ZM0 100H768V103H0ZM0 409H768V412H0Z"/>
${[68, 154, 614, 700].map((x, i) => star(x, i % 3 ? 242 : 323, i % 3 ? 1.5 : 1) + star(x, i % 3 ? 349 : 172, 0.64)).join("")}
<g font-family="DejaVu Sans" font-weight="bold" text-anchor="middle" fill="#fffbea" stroke="#572205" stroke-width="9" stroke-opacity=".65" paint-order="stroke">
<text x="384" y="235" font-size="108" letter-spacing="9">ONLY</text>
<text x="384" y="372" font-size="153" fill="#ffebae">2027</text></g>`,
);
function paw(x, y) {
  return `<g transform="translate(${x} ${y}) scale(1.0,1.68)" fill="#f3bf6b">
 <ellipse cx="0" cy="8" rx="26" ry="17"/>
 ${[-1.5, -0.5, 0.5, 1.5].map((i) => `<ellipse cx="${i * 17}" cy="${-23 + 5 * i * i}" rx="7" ry="10"/>`).join("")}</g>`;
}
write(
  "myavs",
  768,
  192,
  `<text x="384" y="143" fill="#fff2d6" font-size="85" transform="translate(0,-95) scale(1,1.58)" text-anchor="middle" letter-spacing="7" font-weight="bold" font-family="DejaVu Sans">МЯВС</text>${paw(174, 100) + paw(594, 100)}`,
);

// Needles are tapered and slightly curved. The forked shoots on a sprig
// overlap and cast small dark marks at the base of each needle.
let seed = 2027;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
function spray(x, y, a, l, w, n) {
  const endX = x + Math.sin(a) * l,
    endY = y - Math.cos(a) * l;
  let art = `<path stroke="#62492b" stroke-width="4" d="M${x} ${y} L${endX} ${endY}"/>`;
  for (let layer = 0; layer < 3; layer++)
    for (let j = 0; j < n; j++) {
      const t = (j + 0.75 * rand()) / n,
        u = x + (endX - x) * t,
        v = y + (endY - y) * t;
      const b = a + (j % 2 ? 1 : -1) * (0.46 + 0.9 * rand()) * (1 - 0.46 * t);
      const length = w * (0.6 + 0.5 * rand()) * (1 - 0.57 * t ** 5);
      const c = [
        "#13402a",
        "#195130",
        "#2c6e48",
        "#397956",
        "#519359",
        "#619861",
        "#90b878",
      ][Math.floor(rand() * 3 + layer * 1.6)];
      const angle = (b * 180) / Math.PI;
      art += `<path fill="${c}" transform="translate(${u} ${v}) rotate(${angle})" d="M-2 0 Q-4 ${-length * 0.69} 1 ${-length} Q3 ${-length * 0.72} 2 0Z"/>`;
    }
  return art;
}
let needles = spray(128, 509, 0, 476, 70, 154);
for (let i = 0; i < 6; i++)
  for (let s of [-1, 1]) {
    needles += spray(
      128,
      474 - i * 61,
      s * (0.63 - i * 0.033),
      146 - i * 10,
      44,
      58,
    );
  }
needles += spray(128, 459, 0, 414, 53, 108);
write("sprig", 256, 512, needles);
