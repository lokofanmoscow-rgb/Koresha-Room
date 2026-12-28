import * as T from "three";

const rest = new T.Vector3(2.32, 1.362, 0.787);
const flat = new T.Quaternion().setFromEuler(new T.Euler(0, 0, -Math.PI / 2 + 0.09));
const tilt = 0.29;
const upright = new T.Quaternion().setFromEuler(
  new T.Euler(Math.PI / 2 - tilt, 0, -Math.PI / 2, "ZYX"),
);
export const heldPose = [1.52, 1.21, 1.37, Math.PI / 2, -tilt, 52];
const hand = new T.Vector3().fromArray(heldPose);
const forward = new T.Vector3(Math.cos(tilt), 0, -Math.sin(tilt));

function rounded(w, h, r) {
  const shape = new T.Shape();
  const x = w / 2 - r, y = h / 2 - r;
  shape.absarc(x, y, r, 0, Math.PI / 2);
  shape.absarc(-x, y, r, Math.PI / 2, Math.PI);
  shape.absarc(-x, -y, r, Math.PI, 1.5 * Math.PI);
  shape.absarc(x, -y, r, 1.5 * Math.PI, 2 * Math.PI);
  return shape.closePath();
}

// Photograph the loaded pet once, before the first frame. No duplicate model
// or network image is needed for the app icon.
function portrait(renderer, pet) {
  const icon = document.createElement("canvas");
  icon.width = icon.height = 256;
  const cam = new T.OrthographicCamera(-0.232, 0.232, 0.232, -0.232, 0.01, 3);
  cam.up.set(0, 0, 1);
  cam.position.copy(pet.localToWorld(new T.Vector3(0, -110, 53)));
  cam.lookAt(pet.localToWorld(new T.Vector3(0, -20, 33)));
  const old = renderer.getClearColor(new T.Color());
  renderer.setClearColor(0x67529e);
  renderer.render(pet, cam);
  icon.getContext("2d").drawImage(renderer.domElement, 0, 0, 256, 256);
  renderer.setClearColor(old);
  return icon;
}

function wallpaper(ctx, icon) {
  const sky = ctx.createLinearGradient(0, 0, 0, 1100);
  sky.addColorStop(0, "#09122e");
  sky.addColorStop(0.52, "#293059");
  sky.addColorStop(0.75, "#855b88");
  sky.addColorStop(0.9, "#ff9866");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 540, 1100);
  ctx.fillStyle = "#fff4d9";
  for (let i = 1; i < 114; i++) {
    const r = i % 4 === 0 ? 2.4 : 1.4;
    ctx.fillRect(i * 139 % 540, 69 + (i * i * 31) % 760, r, r);
  }
  ctx.beginPath();
  ctx.arc(405, 193, 46, 0, 2 * Math.PI);
  ctx.fill();
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 14; i++) {
      const x = i * 47 - 14 * row;
      const y = 832 + row * 84 + ((i + 2 * row) * 67) % 117;
      ctx.fillStyle = row ? "#0e142b" : "#403455";
      ctx.fillRect(x, y, 49, 300);
      ctx.fillRect(x + 16, y - 10, 23, 12);
      for (let j = 0; j < 20; j++) {
        ctx.fillStyle = (i * 3 + j * 7) % 11 < 3 ? "#ffce89" : "#ffffff15";
        ctx.fillRect(x + 10 + (j % 2) * 17, y + 14 + (j >> 1) * 20, 8, 11);
      }
    }
  }
  function box(x, y, w, h, r, fill) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  }
  ctx.fillStyle = "white";
  ctx.font = "600 21px system-ui";
  ctx.fillText(new Date().toTimeString().slice(0, 5), 46, 43);
  for (let i = 0; i < 4; i++) box(408 + i * 8, 37 - i * 4, 5, 6 + i * 4, 2, "white");
  box(452, 25, 34, 18, 5, "white");
  box(487, 30, 3, 8, 1, "white");
  box(182, 1069, 176, 7, 4, "#fff");

  ctx.save();
  ctx.shadowColor = "#08062499";
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  box(161, 331, 218, 218, 56, "#ffdfad");
  ctx.restore();
  box(165, 335, 210, 210, 52, "#67529e");
  ctx.save();
  ctx.clip();
  ctx.drawImage(icon, 165, 335, 210, 210);
  ctx.restore();
  ctx.textAlign = "center";
  ctx.fillStyle = "#fffaf1";
  ctx.font = "bold 62px system-ui";
  ctx.fillText("Мявс", 270, 628);
  box(151, 674, 238, 79, 40, "#ffdb9c");
  ctx.fillStyle = "#312141";
  ctx.font = "bold 36px system-ui";
  ctx.fillText("Играть", 286, 726);
  ctx.fill(new Path2D("M194 698 L218 713 L194 728Z"));
}

export function createPhone(renderer, pet) {
  const group = new T.Group();
  const icon = portrait(renderer, pet);
  const surface = document.createElement("canvas");
  surface.width = 540;
  surface.height = 1100;
  const ctx = surface.getContext("2d");
  const map = new T.CanvasTexture(surface);
  map.colorSpace = T.SRGBColorSpace;
  function power(on) {
    if (on) wallpaper(ctx, icon);
    else {
      const glass = ctx.createLinearGradient(0, 0, 540, 900);
      for (const [stop, hex] of [[0,"#38383c"], [0.35,"#161821"], [0.36,"#101016"], [1,"#04040a"]])
        glass.addColorStop(stop, hex);
      ctx.fillStyle = glass;
      ctx.fillRect(0, 0, 540, 1100);
    }
    map.needsUpdate = true;
  }
  function part(geometry, color, z, extra) {
    const mesh = new T.Mesh(geometry, new T.MeshBasicMaterial({ color, ...extra }));
    mesh.position.z = z;
    group.add(mesh);
    return mesh;
  }
  const caseShape = rounded(0.098, 0.19, 0.014);
  part(new T.ExtrudeGeometry(caseShape, {
    depth: 0.008, bevelThickness: 0.0016, bevelSize: 0.0016, bevelSegments: 3,
  }), 0x987b62, 0.002);
  part(new T.ShapeGeometry(caseShape), 0xf3daaa, 0.0118);
  part(new T.ShapeGeometry(rounded(0.096, 0.188, 0.013)), 0x09090c, 0.012);
  for (const side of [-1, 1]) {
    const key = part(new T.BoxGeometry(0.002, side > 0 ? 0.025 : 0.041, 0.004), 0xd4bd9b, 0.006);
    key.position.set(side * 0.051, side > 0 ? 0.018 : 0.032, 0.006);
  }
  const glass = new T.ShapeGeometry(rounded(0.088, 0.18, 0.011));
  const uv = glass.getAttribute("uv");
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, uv.getX(i) / 0.088 + 0.5, uv.getY(i) / 0.18 + 0.5);
  const screen = part(glass, 0xffffff, 0.0122, { map });
  part(new T.ShapeGeometry(rounded(0.028, 0.007, 0.003)), 0x060609, 0.0125).position.y = 0.084;
  part(new T.CircleGeometry(0.0016, 20), 0x242536, 0.0128).position.set(0.009, 0.084, 0.0128);
  const shadow = part(new T.ShapeGeometry(rounded(0.111, 0.203, 0.019)), 0x190b07,
    0.0002, { transparent: true, opacity: 0.49, depthWrite: false });
  shadow.raycast = () => {};
  shadow.position.y = -0.002;
  const center = rest.clone().add(screen.position);
  const dest = new T.Vector3();
  function place(raised, zoom, ratio) {
    // Keep the entire handset in frame, then push the glass past all four edges.
    const span = T.MathUtils.lerp(Math.max(0.124, 0.061 / ratio), Math.min(0.084, 0.041 / ratio), zoom);
    const depth = span / Math.tan(heldPose[5] * Math.PI / 360) + screen.position.z;
    dest.copy(hand).addScaledVector(forward, depth);
    group.position.lerpVectors(rest, dest, raised);
    group.position.z += 0.19 * Math.sin(raised * Math.PI);
    group.quaternion.slerpQuaternions(flat, upright, raised);
    shadow.visible = raised === 0;
  }
  place(0, 0, 1);
  power(false);
  return { group, screen, center, power, place };
}
