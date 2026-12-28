import { CanvasTexture } from "three";

// Vertical bounds for the magnifier, as fractions of each card’s height.
const leagues = [
  ["ucl", "ЛЧ", "6-й тур. Сергей 368, Слава 365, Дамир 358.", 0.357, 0.982],
  ["epl", "АПЛ", "17-й тур. Сергей 1077, Слава 1060, Дамир 988.", 0.29, 0.995],
  ["rpl", "РПЛ", "17-й тур. Сергей 959, Дамир 930, Слава 912.", 0.2, 0.895],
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

function drawTable(ctx, { image, top, bottom }, zoomed) {
  // Keep the round number and all three scores in view at both scales.
  const h = zoomed ? 900 / (bottom - top) : 900;
  const w = (h * image.naturalWidth) / image.naturalHeight;
  ctx.drawImage(image, (1600 - w) / 2, zoomed ? -top * h : 0, w, h);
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
  const back = document.createElement("button");
  const zoom = document.createElement("button");
  let selected = null;
  let zoomed = false;

  function paint() {
    drawPitch(ctx);
    if (selected) {
      ctx.fillStyle = "#03061cc9";
      ctx.fillRect(0, 0, 1600, 900);
      const { image } = selected;
      if (image.complete && image.naturalWidth) {
        drawTable(ctx, selected, zoomed);
      } else {
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";
        ctx.font = "600 58px system-ui, sans-serif";
        ctx.fillText(
          image.complete ? "Таблица недоступна" : "Загрузка…",
          800,
          470,
        );
      }
    }
    texture.needsUpdate = true;
    invalidate();
  }

  const buttons = leagues.map(([league, label, result, top, bottom]) => {
    const button = document.createElement("button");
    const path = art("standings-" + league + ".jpg");
    button.className = "league " + league;
    button.textContent = "Таблица " + label;
    button.style.setProperty("--badge", "url(" + path + ")");
    button.onclick = () => {
      const image = new Image();
      selected = { button, image, top, bottom };
      image.onload = image.onerror = () => {
        if (selected?.image === image) paint();
      };
      image.src = path;
      for (const item of buttons) item.hidden = true;
      back.hidden = zoom.hidden = false;
      back.setAttribute(
        "aria-label",
        button.textContent + ". " + result + " К выбору лиги",
      );
      back.focus({ preventScroll: true });
      paint();
    };
    return button;
  });

  function draw(idle = true) {
    selected = null;
    zoomed = false;
    back.hidden = zoom.hidden = true;
    zoom.setAttribute("aria-pressed", "false");
    for (const button of buttons) button.hidden = false;
    if (idle) {
      fantasy(ctx);
      texture.needsUpdate = true;
    } else paint();
  }

  function backToMenu() {
    if (!selected) return false;
    const { button } = selected;
    draw(false);
    button.focus({ preventScroll: true });
    return true;
  }
  back.className = "table-back";
  back.onclick = backToMenu;
  zoom.className = "table-zoom";
  zoom.setAttribute("aria-label", "Увеличить таблицу");
  zoom.onclick = () => {
    zoomed = !zoomed;
    zoom.setAttribute("aria-pressed", String(zoomed));
    paint();
  };
  const exit = document.createElement("button");
  exit.id = "leaveStandings";
  exit.textContent = "Встать";
  exit.onclick = leave;
  panel.append(...buttons, back, zoom, exit);
  draw();
  return { texture, panel, draw, backToMenu };
}
