const reader = document.querySelector("#reader");
const volume = reader.querySelector(".volume");
const previous = reader.querySelector(".previous");
const next = reader.querySelector(".next");
const counter = reader.querySelector("output");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

const card = `<svg class="playing-card" viewBox="0 0 180 260" role="img" aria-label="Семёрка бубен">
  <rect x="1" y="1" width="178" height="258" rx="11" fill="#fffffa" stroke="#c3b39b"/>
  <g fill="#cf1728">
    <g id="corner"><text x="10" y="31" font-family="Georgia,serif" font-size="32">7</text><path d="M18 36l7 10-7 10-7-10z"/></g>
    <use href="#corner" transform="rotate(180 90 130)"/>
    ${[
      [53, 49],
      [127, 49],
      [90, 90],
      [53, 130],
      [127, 130],
      [53, 211],
      [127, 211],
    ]
      .map(
        ([x, y]) =>
          `<path transform="translate(${x} ${y})" d="M0 -23 L16 0 0 23 -16 0Z"/>`,
      )
      .join("")}
  </g>
</svg>`;
const contents = [
  '<div class="emboss"><span>♢</span><strong>ЛЕТОПИСЬ<br>КОРЕШЕЙ</strong><small>◆</small></div>',
  '<div class="print selfie"><img data-file="album.jpg" alt="Четверо друзей на ночной улице"></div>',
  '<strong class="name">MEHMET<br>YILMAZ</strong>',
  '<div class="print toast"><img data-file="album.jpg" alt="Ржаные гренки"></div>',
  '<div class="print stamp"><img data-file="stamp.jpg" alt="Красно-синий плакат"></div>',
  '<div class="print logo"><img data-file="album.jpg" alt="М.Видео"><span>Контора пидорасов</span></div>',
  '<div class="print kitten"><img data-file="album.jpg" alt="Рыжий котёнок"></div>',
  card,
  '<strong class="quantum">КВАНТОВОЕ<br>БЕССМЕРТИЕ</strong>',
  '<div class="print snow"><img data-file="pub.jpg" alt="Собака в снегу"></div>',
  '<div class="print balloon"><img data-file="pub.jpg" alt="Друг с белым воздушным шаром"></div>',
  '<figure class="tactics"><div class="print hand"><img data-file="pub.jpg" alt="Рука у края стола"></div><figcaption>ТАКТИКА ПРИГОЖИНА</figcaption></figure>',
];

// Keep the decoded photo elements on their original pages across page turns.
const leaves = contents.map((html, n) => {
  const leaf = document.createElement("div");
  leaf.className = "leaf";
  leaf.dataset.page = n;
  leaf.innerHTML = html + (n ? `<small class="folio">${n}</small>` : "");
  return leaf;
});

export async function prepareBook(assetUrl) {
  await Promise.all(
    leaves.map(async (leaf) => {
      const img = leaf.querySelector("img");
      if (!img) return;
      img.decoding = "sync";
      img.draggable = false;
      img.src = assetUrl(img.dataset.file);
      await img.decode();
    }),
  );
}

// The cover and first page stand alone. Pair the remaining pages in order.
const spreads = [[0], [1]];
for (let n = 2; n < contents.length; n += 2)
  spreads.push(n + 1 < contents.length ? [n, n + 1] : [n]);

let index, busy, start, returnBook;
function paint(i) {
  index = i;
  const pages = spreads[i];
  volume.dataset.layout =
    i === 0 ? "cover" : pages.length === 1 ? "single" : "pair";
  volume.replaceChildren(...pages.map((n) => leaves[n]));
  previous.disabled = !i;
  next.setAttribute(
    "aria-label",
    i === spreads.length - 1 ? "Вернуть на полку" : "Далее",
  );
  counter.textContent = i
    ? pages.join(" – ") + " / " + (contents.length - 1)
    : "Обложка";
}
function move(el, from, to, duration) {
  if (reduced.matches || !el.animate) return Promise.resolve();
  return el
    .animate([{ transform: from }, { transform: to }], {
      duration,
      easing: "ease-in-out",
      fill: "forwards",
    })
    .finished.then((animation) => animation.cancel());
}
function shelf() {
  const box = document.querySelector("#read").getBoundingClientRect();
  return `translate(${box.left + box.width / 2 - innerWidth / 2}px,${box.top - innerHeight / 2}px) rotateY(76deg) scale(.12)`;
}
async function turn(step) {
  if (busy || index + step < 0) return;
  if (index + step === spreads.length) return close();
  busy = true;
  const dest = index + step;
  // Turn the outgoing face around the binding, then reveal the reverse side.
  const face = step > 0 ? volume.lastElementChild : volume.firstElementChild;
  face.style.transformOrigin = step > 0 ? "left" : "right";
  await move(face, "none", `rotateY(${-87 * step}deg)`, 155);
  paint(dest);
  const reverse = step > 0 ? volume.firstElementChild : volume.lastElementChild;
  reverse.style.transformOrigin = step > 0 ? "right" : "left";
  await move(reverse, `rotateY(${87 * step}deg)`, "none", 155);
  busy = false;
}
async function close() {
  if (busy) return;
  busy = true;
  if (index) {
    await move(volume, "none", "rotateY(87deg)", 160);
    paint(0);
    await move(volume, "rotateY(-87deg)", "none", 135);
  }
  await move(volume, "none", shelf(), 285);
  reader.close();
  start = null;
  returnBook();
  busy = false;
}
export async function openBook(onReturn) {
  if (reader.open || busy) return;
  returnBook = onReturn;
  busy = true;
  paint(0);
  reader.showModal();
  await move(volume, shelf(), "none", 300);
  busy = false;
}
previous.onclick = () => turn(-1);
next.onclick = () => turn(1);
reader.querySelector(".put-back").onclick = close;
reader.oncancel = (e) => {
  e.preventDefault();
  close();
};
reader.onkeydown = (e) => {
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    turn(e.key === "ArrowRight" ? 1 : -1);
  }
};
reader.onpointerdown = (e) => {
  if (!e.isPrimary || e.target.closest("button")) return;
  start = { id: e.pointerId, x: e.clientX, y: e.clientY };
  reader.setPointerCapture(e.pointerId);
};
reader.onpointercancel = () => (start = null);
reader.onpointerup = (e) => {
  if (start?.id !== e.pointerId) return;
  const dx = e.clientX - start.x,
    dy = e.clientY - start.y;
  start = null;
  if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) turn(dx < 0 ? 1 : -1);
  else if (Math.hypot(dx, dy) < 10) {
    const rect = volume.getBoundingClientRect();
    if (e.clientY >= rect.top && e.clientY <= rect.bottom)
      turn(index >= 2 && e.clientX < innerWidth / 2 ? -1 : 1);
  }
};
