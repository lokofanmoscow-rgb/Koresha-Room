// Print atlas in pixels. Front/back, gusset, order label and folded seam.
const { Resvg } = require("@resvg/resvg-js");
const fs = require("node:fs");
let seed = 7;
function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}

let barcode = "";
for (let x = 1380; x < 1910; ) {
  const width = 2 + Math.floor(random() * 6);
  barcode += `M${x} 255h${width}v29h-${width}Z`;
  x += width + 2 + Math.floor(random() * 5);
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="1120" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <path id="arches" fill="#ffca05" d="M0 300C0 136 50 0 111 0Q176 0 200 151Q224 0 289 0C350 0 400 136 400 300H334C334 152 312 19 283 19C253 19 227 144 227 279H173C173 144 147 19 117 19C88 19 66 152 66 300Z"/>
    <pattern id="stripes" width="90" height="1100" patternUnits="userSpaceOnUse">
      <path fill="#d41d1f" d="M0 0h46v1100H0Z"/>
    </pattern>
    <linearGradient id="kraft" x2="0%" y2="100%">
      <stop stop-color="#d8a56a"/><stop offset="0.22" stop-color="#efc68b"/><stop offset="1" stop-color="#d69f62"/>
    </linearGradient>
  </defs>
  <rect width="2048" height="1120" fill="url(#kraft)"/>
  <path fill="#d81920" d="M0 478Q410 555 814 478V1120H0Z"/>
  <use xlink:href="#arches" transform="translate(190 572) scale(1.1)"/>
  <g fill="#fffbf3" text-anchor="middle" font-family="Liberation Sans" font-weight="bold">
    <text x="410" y="1005" font-size="97" letter-spacing="-5">McDonald’s</text>
    <text x="657" y="901" font-size="29">®</text>
  </g>
  <rect x="824" y="0" width="435" height="1120" fill="url(#stripes)"/>
  <path fill="#9e1015" opacity=".58" d="M824 1060h435v60H824Z"/>
  <rect x="1276" width="760" height="316" fill="#fffefb"/>
  <g fill="#131214" text-anchor="middle" font-family="DejaVu Sans" font-weight="bold">
    <text x="1656" y="208" font-size="168" letter-spacing="-7">7 заказ</text>
    <path d="${barcode}"/>
  </g>
  <path fill="#d61c21" d="M1296 388h252v472h-252z"/>
  <use xlink:href="#arches" transform="translate(1342 692) scale(.4)"/>
  <path fill="#814223" d="M1590 430h445v20h-445Z"/>
</svg>`;
const image = new Resvg(svg, {font: {loadSystemFonts: true}}).render();
fs.writeFileSync("docs/art/bag.png", image.asPng());
