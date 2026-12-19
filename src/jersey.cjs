// The back print is registered to the cloth in millimetres. Keep the closing
// parenthesis independent of the name so it folds over the rim of the table.
const { Resvg } = require("@resvg/resvg-js");
const fs = require("node:fs");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="1680" viewBox="-280 0 560 840">
<rect x="-280" width="560" height="840" fill="#efe9df"/>
<rect x="-34" y="62" width="68" height="9" rx="1" fill="#ac1e2b"/>
<rect x="-10" y="62" width="20" height="9" fill="#f3f0e2"/>
<rect x="-4" y="62" width="8" height="9" fill="#20583a"/>
<g fill="#382d29">
  <text font-family="DejaVu Sans" font-size="62" font-weight="bold"
    transform="scale(.84 1)" text-anchor="middle" y="170">КОРЕШ</text>
  <path d="M-65 231H-18C91 348 91 543 -18 674H-65C43 535 43 357 -65 231Z"/>
</g></svg>`;
fs.writeFileSync("docs/art/jersey.png", new Resvg(svg).render().asPng());
