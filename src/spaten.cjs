// Printed aluminium sleeve. Coordinates in the reference's front projection.
const { Resvg } = require("@resvg/resvg-js");
const fs = require("node:fs");
const hatching = Array.from({ length: 23 }, (_, i) => {
  const x = 151 + i * 8;
  return `<path d="M${x} 293 l-3 ${i % 7 === 0 ? 66 : 12 + ((i * 7) % 22)} M${x - 13} 502 l5 -${14 + (i % 3) * 4}"/>`;
}).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1800" viewBox="0 0 480 1200">
<defs>
 <linearGradient id="can"><stop stop-color="#c5b6a4"/><stop offset=".48" stop-color="#f6e8df"/><stop offset="1" stop-color="#d8caba"/></linearGradient>
 <path id="shield" d="M74 247 H406 L402 458 Q396 626 240 650 Q84 626 78 458Z"/>
</defs>
<rect width="480" height="1200" fill="url(#can)"/>
<g fill="white" fill-opacity=".29" font-family="DejaVu Sans" font-size="116" font-weight="bold" transform="skewX(-11)">
 <text x="-120" y="185">ER</text><text x="144" y="632">HELL</text><text x="241" y="1075">1894</text>
</g>
<g stroke="#191619" stroke-width="5" stroke-linejoin="round" fill="none">
 <use href="#shield" fill="#ca0016" stroke-width="17"/><use href="#shield" stroke="#fff9e6" stroke-width="7"/><use href="#shield" stroke-width="3"/>
 <path fill="#fffdf7" stroke-width="7" d="M151 290 Q151 282 165 282 L308 282 Q321 282 322 295 L347 494 Q347 513 331 513 L281 510 Q263 508 264 525 L267 616 Q240 632 213 616 L216 525 Q216 508 198 510 L142 513 Q128 513 131 492Z"/>
 <g stroke-width="3" stroke-linecap="round">${hatching}<path d="M212 517 L228 397 M264 517 L241 388 V340" stroke-dasharray="14 8 2 9"/>
 ${Array.from({ length: 26 }, (_, i) => `<path d="M248 ${424 + i * 6} l${i < 15 ? 3 + i : 11} 3"/>`).join("")}</g>
 <path d="M211 614 Q240 601 269 614 M208 578 Q242 564 272 578" stroke-width="13"/><path d="M211 614 Q240 601 269 614 M208 578 Q242 564 272 578" stroke="#fff9f3"/>
 <ellipse cx="240" cy="621" rx="27" ry="7" fill="#f3ece7"/>
</g>
<g fill="#191619" text-anchor="middle" font-weight="bold" font-family="Liberation Serif">
 <text x="164" y="590" font-size="62">G</text><text x="316" y="590" font-size="62">S</text>
 <text x="240" y="694" font-size="44" font-style="italic">Schutz ~ Marke</text>
 <text x="240" y="784" font-size="86">SPATEN</text>
 <text x="240" y="838" font-size="46" font-family="Liberation Sans">Münchner Hell</text>
 <rect x="68" y="936" width="344" height="116" fill="#14584a" stroke="#11432d" stroke-width="5"/>
 <rect x="70" y="940" width="340" height="108" fill="none" stroke="#fffdee" stroke-width="5"/>
 <g fill="#fffce9" font-size="29" font-family="Liberation Sans">
  <text x="240" y="985">The first Munich Hell</text>
  <text x="240" y="1024">- brewed since 1894 -</text>
 </g><text x="-897" y="467" transform="rotate(-90)" font-size="22">0,5 l   ·   5,2% vol.   ·   München</text>
</g></svg>`;
fs.writeFileSync("docs/art/spaten.png", new Resvg(svg).render().asPng());
