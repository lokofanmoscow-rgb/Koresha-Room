import { CanvasTexture, LinearFilter } from "three";

// A scripted scene on the monitor. All animation times are in milliseconds.
const caption = "Идёт перехват сигнала разговора Европейцев";
const received = "СИГНАЛ ПОЛУЧЕН";
const lines = [
  "Макрон:",
  "Да, Энди, именно мы должны",
  "решать, куда ведёт этот путь,",
  "а не русские. Мы — Европа.",
  "Русские всегда останутся",
  "азиатами, какими они были",
  "ещё со времён Ивана Грозного.",
];
export const scanTime = 7000;
const confirmation = scanTime + 350;
const rollStart = confirmation + 1650;
const rollTime = 15400;
export const duration = rollStart + rollTime;
const mint = "#8ffad1";
const cream = "#fff4d8";

export function createMonitor() {
  const panel = document.createElement("canvas");
  panel.width = 1152;
  panel.height = 648;
  panel.id = "monitor";
  panel.setAttribute("aria-hidden", "true");
  const ctx = panel.getContext("2d", { alpha: false });
  const texture = new CanvasTexture(panel);
  texture.generateMipmaps = false;
  texture.minFilter = LinearFilter;
  const field = ctx.createRadialGradient(576, 305, 10, 576, 305, 660);
  field.addColorStop(0, "#123a35");
  field.addColorStop(1, "#040f12");
  const fade = ctx.createLinearGradient(0, 0, 0, 648);
  fade.addColorStop(0, "#040d10");
  fade.addColorStop(0.14, "#040d1000");
  fade.addColorStop(0.86, "#040d1000");
  fade.addColorStop(1, "#040d10");

  function text(str, y, font, color = cream) {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.fillText(str, 576, y, 1050);
  }

  function scope(y, amplitude, t) {
    ctx.lineWidth = 3;
    ctx.strokeStyle = mint;
    ctx.beginPath();
    for (let x = 68; x <= 1084; x += 2) {
      const u = (x - 576) / 508;
      const envelope = Math.exp(-5 * u * u);
      const pulse = Math.sin(55 * u + t) * Math.cos(15 * u - t * 0.43);
      ctx.lineTo(x, y + amplitude * envelope * (pulse + 0.23 * Math.sin(135 * u + t)));
    }
    ctx.stroke();
  }

  function draw(t = -1) {
    const rolling = t >= rollStart;
    ctx.fillStyle = rolling ? "#040d10" : field;
    ctx.fillRect(0, 0, 1152, 648);
    if (!rolling) {
      ctx.fillStyle = "#83e3c210";
      for (let i = 0; i < 1152; i += 36) ctx.fillRect(i, 0, 1, 648);
      for (let i = 0; i < 648; i += 36) ctx.fillRect(0, i, 1152, 1);
      ctx.fillStyle = mint;
      for (const x of [32, 1120])
        for (const y of [32, 616]) {
          ctx.fillRect(x, y, x < 576 ? 38 : -38, 3);
          ctx.fillRect(x, y, 3, y < 324 ? 38 : -38);
        }
      text("КАНАЛ   05     /     ИГРОВАЯ СЦЕНА", 77, "bold 26px monospace", mint);
    }
    if (t < 0) {
      scope(283, 125, 1);
      text("ОЖИДАНИЕ СИГНАЛА", 494, "bold 62px sans-serif");
    } else if (t < confirmation) {
      const fraction = Math.min(1, t / scanTime);
      scope(160, 43, t * 0.005);
      text("Идёт перехват сигнала", 275, "bold 64px sans-serif");
      text("разговора Европейцев", 351, "bold 64px sans-serif");
      ctx.fillStyle = "#335753";
      ctx.fillRect(108, 410, 936, 22);
      ctx.fillStyle = mint;
      ctx.fillRect(108, 410, 936 * fraction, 22);
      text(Math.floor(fraction * 100) + "%", 550, "bold 82px monospace", mint);
    } else if (!rolling) {
      scope(240, 98, 3);
      text(received, 442, "bold 91px sans-serif", mint);
    } else {
      const y = 714 - ((t - rollStart) / rollTime) * (820 + (lines.length - 1) * 89);
      lines.forEach((line, i) =>
        text(
          line,
          y + i * 89,
          i ? "60px Georgia, serif" : "bold 60px Georgia, serif",
          i ? cream : mint,
        ),
      );
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, 1152, 648);
    }
    texture.needsUpdate = true;
  }
  draw();
  function description(t) {
    if (t < confirmation) return caption;
    if (t < rollStart) return received;
    return "Игровая сцена. " + lines.join(" ");
  }
  return { texture, draw, description, panel };
}
