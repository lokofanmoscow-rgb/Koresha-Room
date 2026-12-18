const { Resvg } = require("@resvg/resvg-js"),
  fs = require("fs");
let s =
  '<svg xmlns="http://www.w3.org/2000/svg" width="1544" height="1344" viewBox="-772 -672 1544 1344">';
const ruby = "#873527",
  wine = "#6e231e",
  blue = "#1e3841",
  tan = "#bf8648",
  cream = "#e2bc84",
  teal = "#407269";
function rect(x, y, w, h, c) {
  s +=
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" fill="' +
    c +
    '"/>';
}
function border(r, c) {
  rect(-772 + r, -672 + r, 1544 - 2 * r, 1344 - 2 * r, c);
}
function diamond(x, y, r, c) {
  s +=
    '<path d="M' +
    x +
    " " +
    (y - r) +
    "l" +
    r +
    " " +
    r +
    " -" +
    r +
    " " +
    r +
    " -" +
    r +
    " -" +
    r +
    'Z" fill="' +
    c +
    '"/>';
}
function flower(x, y, r, c, d) {
  for (let i = 0; i < 8; i++) {
    let a = (Math.PI * i) / 4;
    diamond(
      x + 0.66 * r * Math.cos(a),
      y + 0.66 * r * Math.sin(a),
      0.33 * r,
      c,
    );
  }
  diamond(x, y, 0.58 * r, d);
  diamond(x, y, 0.32 * r, cream);
  diamond(x, y, 0.19 * r, c);
}
[wine, tan, blue, cream, ruby, cream, blue, tan, wine, tan, ruby].forEach(
  (c, i) => border([0, 8, 11, 15, 20, 49, 53, 133, 141, 148, 152][i], c),
);
for (let j of [-1, 1]) {
  for (let i = -16; i <= 16; i++)
    diamond(i * 44, 637 * j, 12, i % 2 ? tan : cream);
  for (let i = -14; i <= 14; i++)
    diamond(737 * j, i * 44, 12, i % 2 ? tan : cream);
  for (let i = -11; i <= 11; i++)
    flower(i * 60, j * 579, i % 2 ? 26 : 35, i % 2 ? cream : teal, ruby);
  for (let i = -9; i <= 9; i++)
    flower(j * 679, i * 60, i % 2 ? 26 : 35, i % 2 ? cream : teal, ruby);
}
for (let j = -7; j <= 7; j++)
  for (let i = -8; i <= 8; i++) {
    let x = i * 68,
      y = j * 68;
    if ((i + j) % 2) flower(x, y, 19, tan, wine);
    else {
      diamond(x, y, 44, wine);
      diamond(x, y, 39, tan);
      diamond(x, y, 36, ruby);
      flower(x, y, 33, blue, teal);
    }
  }
for (let j = -1; j <= 1; j++) {
  let x = 397 * j;
  for (let y of j ? [-242, 242] : [0]) {
    let a = j ? 140 : 285;
    [cream, blue, tan, ruby, blue, wine, tan].forEach((c, i) =>
      diamond(x, y, a * [1, 0.97, 0.89, 0.86, 0.81, 0.56, 0.47][i], c),
    );
    flower(x, y, a * 0.44, blue, ruby);
    for (let k of [-1, 1])
      for (let n of [-1, 1])
        flower(x + a * 0.335 * k, y + a * 0.335 * n, a * 0.11, cream, teal);
  }
}
fs.writeFileSync("docs/art/rug.png", new Resvg(s + "</svg>").render().asPng());
