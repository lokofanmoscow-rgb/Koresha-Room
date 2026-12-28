import { CanvasTexture } from "three";

const leagues = [
  ["ucl", "ЛЧ", "6-й тур. Сергей 368, Слава 365, Дамир 358."],
  ["epl", "АПЛ", "17-й тур. Сергей 1077, Слава 1060, Дамир 988."],
  ["rpl", "РПЛ", "17-й тур. Сергей 959, Дамир 930, Слава 912."],
];

// The pitch stays on the 3D screen. At the seat the buttons replace the cup.
export function createStandings(art, show, leave) {
  const pitch = document.createElement("canvas");
  pitch.width = 1024;
  pitch.height = 576;
  const ctx = pitch.getContext("2d", { alpha: false });
  const texture = new CanvasTexture(pitch);
  const field = ctx.createRadialGradient(512, 248, 32, 512, 288, 640);
  field.addColorStop(0, "#184b99");
  field.addColorStop(1, "#020918");
  function draw(idle = true) {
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
    if (idle) {
      ctx.fillStyle = ctx.strokeStyle = "#ffda88";
      ctx.lineWidth = 15;
      ctx.lineJoin = "round";
      ctx.stroke(new Path2D("M447 145H393Q393 230 469 230M577 145H631Q631 230 555 230"));
      ctx.fill(new Path2D("M437 114H587Q587 246 523 265V300L569 315V329H455V315L501 300V265Q437 246 437 114"));
      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      ctx.font = "bold 84px system-ui, sans-serif";
      ctx.fillText("ТАБЛИЦЫ", 512, 454);
    }
    texture.needsUpdate = true;
  }
  draw();

  const panel = document.createElement("section");
  panel.id = "standings";
  panel.setAttribute("aria-label", "Турнирные таблицы");
  for (const [league, label, result] of leagues) {
    const button = document.createElement("button");
    const type = "standings-" + league;
    button.className = league;
    button.textContent = "Таблица " + label;
    button.style.setProperty("--badge", "url(" + art(type + ".jpg") + ")");
    button.onclick = () => show(type, null, button.textContent + ". " + result);
    panel.append(button);
  }
  const exit = document.createElement("button");
  exit.id = "leaveStandings";
  exit.textContent = "Встать";
  exit.onclick = leave;
  panel.append(exit);
  return { texture, panel, draw };
}
