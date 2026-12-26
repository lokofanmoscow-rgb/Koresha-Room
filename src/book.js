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
  '<figure class="park"><div class="print"><img data-file="pines.jpg" alt="Солнечная аллея с высокими пиниями"></div><figcaption>Это что я вижу после кексов</figcaption></figure>',
  '<div class="print chat first"><img data-file="group.webp" alt="Сообщения Валерия Орлова"></div>',
  '<div class="print chat second"><img data-file="group.webp" alt="Переписка Валерия и Вячеслава"></div>',
  '<div class="print chat notice"><img data-file="group.webp" alt="Валерий Орлов покинул(а) группу"></div>',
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

const binding = volume.querySelector(".binding");
const lining = document.createElement("div");
lining.className = "lining left";
lining.setAttribute("aria-hidden", "true");
lining.append(document.querySelector("h1 .mark").cloneNode(true));
const endpaper = lining.cloneNode(true);
endpaper.className = "lining right";
leaves.forEach((leaf, n) =>
  leaf.classList.add(n && n % 2 === 0 ? "left" : "right"),
);

let index, busy, gesture, returnBook;
function sides(i) {
  const [first, second] = spreads[i];
  if (!i) return [null, leaves[0]];
  if (second) return [leaves[first], leaves[second]];
  return first === 1 ? [lining, leaves[first]] : [leaves[first], endpaper];
}
function paint(i) {
  index = i;
  const pages = spreads[i];
  volume.dataset.layout = i ? "open" : "cover";
  binding.style.transform = "";
  binding.replaceChildren(...sides(i).filter(Boolean));
  previous.disabled = !i;
  next.setAttribute(
    "aria-label",
    i === spreads.length - 1 ? "Вернуть на полку" : "Далее",
  );
  counter.textContent = i
    ? pages.join(" – ") + " / " + (contents.length - 1)
    : "Обложка";
}

function move(from, to, duration) {
  if (reduced.matches || !volume.animate) return Promise.resolve();
  return volume.animate([{ transform: from }, { transform: to }], {
    duration,
    easing: "ease-in-out",
  }).finished;
}
function shelf() {
  const box = document.querySelector("#read").getBoundingClientRect();
  return `translate(${box.left + box.width / 2 - innerWidth / 2}px,${box.top - innerHeight / 2}px) rotateY(76deg) scale(.12)`;
}

// A sheet has two printed faces. Keep the two stationary pages behind it
// throughout the turn, including when a drag reverses halfway through.
function lift(dest) {
  const from = Math.min(index, dest),
    to = Math.max(index, dest);
  const [left, front] = sides(from);
  const [back, right] = sides(to);
  const sheet = document.createElement("div");
  sheet.className = "sheet";
  sheet.append(front, back);
  const shade = document.createElement("div");
  shade.className = "page-shadow";
  binding.replaceChildren(...[left, right, shade, sheet].filter(Boolean));
  const opening = from === 0;
  return (progress) => {
    const t = dest > index ? progress : 1 - progress;
    const rise = Math.sin(t * Math.PI);
    const bend = opening ? 0 : rise;
    // The stiff front board moves the spine from the centre of the closed
    // cover to the centre of the open spread. Paper bows along its free edge.
    if (opening) binding.style.transform = `translateX(${-25 * (1 - t)}%)`;
    sheet.style.transform = `rotateY(${-180 * t}deg) skewY(${-2 * bend}deg)`;
    sheet.style.setProperty("--bow", 4 * bend + "%");
    sheet.style.setProperty("--shade", rise);
    shade.style.opacity = opening && t > 0.5 ? 0 : rise * 0.55;
    const cast = Math.cos(t * Math.PI) * (1 + 0.55 * rise);
    shade.style.transform = `scaleX(${Math.max(-1, Math.min(1, cast))})`;
  };
}
function settle(render, from, to, duration) {
  if (reduced.matches || from === to) return Promise.resolve();
  return new Promise((resolve) => {
    const start = performance.now();
    function frame(now) {
      const t = Math.max(0, Math.min(1, (now - start) / duration));
      render(from + (to - from) * t * t * (3 - 2 * t));
      if (t < 1) requestAnimationFrame(frame);
      else resolve();
    }
    requestAnimationFrame(frame);
  });
}
async function turn(step, drag) {
  if (busy || gesture || index + step < 0) return;
  if (index + step === spreads.length) return close();
  busy = true;
  const dest = index + step;
  if (!reduced.matches) {
    const start = drag?.progress ?? 0;
    const render = drag?.render ?? lift(dest);
    render(start);
    await settle(render, start, step ? 1 : 0, step ? 420 - start * 260 : 170);
  }
  paint(dest);
  busy = false;
}
async function close() {
  if (busy) return;
  cancelGesture();
  busy = true;
  if (index && !reduced.matches) {
    const render = lift(0);
    render(0);
    await settle(render, 0, 1, 420);
    paint(0);
  }
  await move("none", shelf(), 285);
  reader.close();
  returnBook();
  busy = false;
}
export async function openBook(onReturn, page = 0) {
  if (reader.open || busy) return;
  returnBook = onReturn;
  busy = true;
  paint(
    Math.max(
      0,
      spreads.findIndex((pages) => pages.includes(page)),
    ),
  );
  reader.showModal();
  await move(shelf(), "none", 300);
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
function cancelGesture() {
  if (!gesture) return;
  clearTimeout(gesture.timer);
  gesture.zoom?.classList.remove("magnified");
  if (gesture.render) paint(index);
  gesture = null;
}
reader.oncontextmenu = (e) => e.preventDefault();
reader.onpointerdown = (e) => {
  if (busy || !e.isPrimary || e.button !== 0 || e.target.closest("button"))
    return;
  const leaf = e.target.closest(".leaf");
  const g = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    width: volume.clientWidth / 2,
  };
  gesture = g;
  reader.setPointerCapture(e.pointerId);
  if (!leaf || !index) return;
  g.timer = setTimeout(() => {
    const scale = Math.min(
      1.95,
      (innerWidth - 24) / leaf.offsetWidth,
      (innerHeight - 36) / leaf.offsetHeight,
    );
    if (scale <= 1.05) return;
    g.zoom = leaf;
    const rect = leaf.getBoundingClientRect();
    leaf.style.setProperty(
      "--shift",
      (innerHeight - rect.height) / 2 - rect.top + "px",
    );
    leaf.style.setProperty("--scale", scale);
    leaf.classList.add("magnified");
  }, 350);
};
reader.onpointermove = (e) => {
  const g = gesture;
  if (g?.id !== e.pointerId || g.zoom) return;
  const dx = e.clientX - g.x,
    dy = e.clientY - g.y;
  if (Math.hypot(dx, dy) > 8) clearTimeout(g.timer);
  if (reduced.matches) return;
  if (!g.render) {
    if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy)) return;
    g.step = dx < 0 ? 1 : -1;
    if (!spreads[index + g.step]) return;
    g.render = lift(index + g.step);
  }
  g.progress = Math.max(0, Math.min(1, (-dx * g.step) / (1.45 * g.width)));
  g.render(g.progress);
};
reader.onpointercancel = cancelGesture;
reader.onlostpointercapture = cancelGesture;
reader.onpointerup = (e) => {
  const g = gesture;
  if (g?.id !== e.pointerId) return;
  if (g.zoom) return cancelGesture();
  clearTimeout(g.timer);
  gesture = null;
  const dx = e.clientX - g.x,
    dy = e.clientY - g.y;
  const swipe = Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy);
  if (g.render) return turn(swipe && dx * g.step < 0 ? g.step : 0, g);
  if (swipe) return turn(dx < 0 ? 1 : -1);
  if (Math.hypot(dx, dy) < 10) {
    const rect = volume.getBoundingClientRect();
    if (e.clientY >= rect.top && e.clientY <= rect.bottom)
      turn(index && e.clientX < innerWidth / 2 ? -1 : 1);
  }
};
