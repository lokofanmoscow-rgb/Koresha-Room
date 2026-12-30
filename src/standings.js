import { CanvasTexture } from "three";

const leagues = [
  {
    key: "ucl",
    title: "Таблица ЛЧ",
    scores: "6-й тур. Сергей 368, Слава 365, Дамир 358.",
    color: "#59cdff",
    shade: "#103abe",
    badge: [0.105, 0.174],
  },
  {
    key: "epl",
    title: "Таблица АПЛ",
    scores: "18-й тур. Сергей 1132, Слава 1121, Дамир 1053.",
    color: "#d395ff",
    shade: "#590db3",
    badge: [0.161, 0.268],
  },
  {
    key: "rpl",
    title: "Таблица РПЛ",
    scores: "17-й тур. Сергей 959, Дамир 930, Слава 912.",
    color: "#ffbc70",
    shade: "#a81b2f",
    badge: [0.114, 0.202],
  },
];

function fantasy(ctx) {
  ctx.fillStyle = "#161616";
  ctx.fillRect(0, 0, 1600, 900);
  // Geometric lowercase lettering, independent of the device's installed fonts.
  ctx.save();
  ctx.translate(800, 450);
  ctx.scale(1.48, 1.48);
  ctx.translate(-408, -50);
  ctx.strokeStyle = "#00c78b";
  ctx.lineWidth = 22;
  const a = "M109 51C109 -18 4 -18 4 51C4 120 109 120 109 51M109 -1V103";
  for (const [x, path] of [
    [0, "M31 103V0Q31 -43 73 -43H88M0 10H81"],
    [100, a],
    [251, "M0 -1V103M0 50C0 -17 94 -16 94 43V103"],
    [367, "M29 -35V64Q29 93 60 93H82M0 10H80"],
    [467, a],
    [609, "M88 30C86 -10 3 -9 3 23C3 62 89 37 89 76C89 112 4 112 0 73"],
    [719, "M0 -1L46 95M97 -1L43 115Q32 140 7 140H-3"],
  ]) {
    ctx.save();
    ctx.translate(x, 0);
    ctx.stroke(new Path2D(path));
    ctx.restore();
  }
  ctx.restore();
}

function drawPitch(ctx) {
  ctx.save();
  ctx.scale(1600 / 1024, 900 / 576);
  const field = ctx.createRadialGradient(512, 248, 32, 512, 288, 640);
  field.addColorStop(0, "#184b99");
  field.addColorStop(1, "#020918");
  ctx.fillStyle = field;
  ctx.fillRect(0, 0, 1024, 576);
  ctx.fillStyle = "#84baff0a";
  for (let x = 56; x < 968; x += 152) ctx.fillRect(x, 32, 76, 512);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#7abfff66";
  ctx.strokeRect(56, 32, 912, 512);
  ctx.beginPath();
  ctx.moveTo(512, 32);
  ctx.lineTo(512, 544);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(512, 288, 86, 0, 2 * Math.PI);
  ctx.stroke();
  for (const x of [56, 968]) {
    const side = Math.sign(512 - x);
    ctx.strokeRect(x, 138, side * 126, 300);
    ctx.strokeRect(x, 223, side * 48, 130);
    ctx.fillStyle = "#a9dbff88";
    ctx.fillRect(x + side * 90 - 3, 285, 6, 6);
  }
  ctx.restore();
}

// Layout and interaction use the same coordinates on the 1600 × 900 LCD.
const left = 210, width = 1180, height = 218, gap = 34;
const rowTop = (i) => 450 - height / 2 + (i - 1) * (height + gap);

export function leagueAt(uv) {
  if (!uv) return -1;
  const x = 1600 * uv.x, y = 900 * (1 - uv.y);
  if (x < left || x > left + width) return -1;
  return leagues.findIndex((_, i) => y >= rowTop(i) && y <= rowTop(i) + height);
}

function drawButton(ctx, league, i, active) {
  const { title, color, shade, badge, image } = league;
  ctx.save();
  ctx.translate(left, rowTop(i));
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#050e24");
  gradient.addColorStop(1, shade);
  ctx.fillStyle = gradient;
  ctx.strokeStyle = active ? "#fff" : color;
  ctx.lineWidth = active ? 9 : 4;
  ctx.shadowColor = active ? color : "#0009";
  ctx.shadowBlur = active ? 31 : 16;
  ctx.beginPath();
  ctx.roundRect(0, 0, width, height, 28);
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0;
  if (image.naturalWidth) {
    const size = image.naturalWidth * badge[1];
    ctx.save();
    ctx.beginPath();
    ctx.arc(128, height / 2, 87, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(
      image,
      (image.naturalWidth - size) / 2,
      image.naturalHeight * badge[0] - size / 2,
      size, size,
      41, height / 2 - 87, 174, 174,
    );
    ctx.restore();
  }
  ctx.fillStyle = "#fff";
  ctx.font = "bold 84px system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(title, 292, height / 2 + 29);
  ctx.strokeStyle = color;
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.lineWidth = 12;
  ctx.stroke(new Path2D("M1068 76l33 33-33 33"));
  ctx.restore();
}

function drawTable(ctx, { image, shade, color }) {
  const glow = ctx.createRadialGradient(800, 450, 160, 800, 450, 910);
  glow.addColorStop(0, shade);
  glow.addColorStop(1, "#020719");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1600, 900);
  if (image.complete && image.naturalWidth) {
    const w = 900 * image.naturalWidth / image.naturalHeight;
    ctx.drawImage(image, (1600 - w) / 2, 0, w, 900);
  } else {
    ctx.fillStyle = "#fff";
    ctx.font = "600 58px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(image.complete ? "Таблица недоступна" : "Загрузка…", 800, 470);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 12;
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.stroke(new Path2D("M143 393l-57 57 57 57M86 450h130"));
}

export function createStandings(art, invalidate, leave) {
  const screen = document.createElement("canvas");
  screen.width = 1600;
  screen.height = 900;
  const ctx = screen.getContext("2d", { alpha: false });
  const texture = new CanvasTexture(screen);
  const panel = document.createElement("section");
  panel.id = "standings";
  panel.setAttribute("aria-label", "Турнирные таблицы");
  const controls = document.createElement("div");
  controls.className = "screen-controls";
  const back = document.createElement("button");
  const items = leagues.map((league) => ({ ...league, image: new Image() }));
  let selected = -1;
  let highlight = -1;

  function paint() {
    ctx.save();
    if (selected === -1) {
      drawPitch(ctx);
      items.forEach((item, i) => drawButton(ctx, item, i, i === highlight));
    } else drawTable(ctx, items[selected]);
    ctx.restore();
    texture.needsUpdate = true;
    invalidate();
  }

  function focus(index) {
    if (highlight === index) return;
    highlight = index;
    if (selected === -1) paint();
  }

  function select(index) {
    selected = index;
    highlight = -1;
    const { title, scores } = items[index];
    back.setAttribute("aria-label", title + ". " + scores + " К выбору лиги");
    controls.replaceChildren(back);
    back.focus({ preventScroll: true });
    paint();
  }

  const buttons = items.map(({ title }, i) => {
    const button = document.createElement("button");
    button.textContent = title;
    button.onfocus = () => focus(i);
    button.onblur = () => focus(-1);
    button.onclick = () => select(i);
    return button;
  });

  function backToMenu() {
    if (selected === -1) return false;
    highlight = selected;
    selected = -1;
    controls.replaceChildren(...buttons);
    paint();
    buttons[highlight].focus({ preventScroll: true });
    return true;
  }
  back.onclick = backToMenu;
  const exit = document.createElement("button");
  exit.id = "leaveStandings";
  exit.textContent = "Встать";
  exit.onclick = leave;
  panel.append(controls, exit);

  function draw(idle = true) {
    selected = highlight = -1;
    if (idle) {
      ctx.save();
      fantasy(ctx);
      ctx.restore();
      texture.needsUpdate = true;
      return;
    }
    controls.replaceChildren(...buttons);
    for (const { key, image } of items) {
      if (image.src && !(image.complete && !image.naturalWidth)) continue;
      image.onload = image.onerror = () => {
        if (panel.isConnected) paint();
      };
      image.src = art("standings-" + key + ".jpg");
    }
    paint();
  }

  function hover(uv) {
    if (selected !== -1) return !!uv;
    focus(leagueAt(uv));
    return highlight !== -1;
  }
  function click(uv) {
    if (!uv || backToMenu()) return;
    const index = leagueAt(uv);
    if (index !== -1) select(index);
  }
  draw();
  return { texture, panel, draw, hover, click, backToMenu };
}
