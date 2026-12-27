import * as T from "three";
import { seam } from "./backrooms.js";
import { Glimpses, occlusion, scale, speed } from "./glimpse.js";

// Model space is +X along the sprint. The cut is just inside the shadow
// cast by the corner. Depth testing draws the actual wallpaper in front.
const cut = `
  uniform vec2 edge;
  varying vec3 local;
  void clipCorner(){
    if (local.x > edge.x + local.y * edge.y) discard;
  }
`;

export function createRunner(bytes, maze) {
  const { buffer, byteOffset } = bytes;
  const [count, faces, links, samples] = new Uint32Array(buffer, byteOffset, 4);
  const stride = 16 * links;
  const motion = new Float32Array(
    buffer,
    byteOffset + 16,
    (samples + 1) * stride,
  );
  const offset = motion.byteOffset + motion.byteLength;
  const points = new Int16Array(buffer, offset, count * 3);
  const info = new T.InterleavedBuffer(
    new Uint8Array(buffer, offset + count * 6, count * 2),
    2,
  );
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(points, 3));
  geometry.setAttribute("linkID", new T.InterleavedBufferAttribute(info, 1, 0));
  geometry.setAttribute(
    "tone",
    new T.InterleavedBufferAttribute(info, 1, 1, true),
  );
  geometry.setIndex(
    new T.BufferAttribute(
      new Uint16Array(buffer, offset + count * 8, faces * 3),
      1,
    ),
  );

  const pose = new Float32Array(stride);
  const uniforms = {
    pose: { value: pose },
    edge: { value: new T.Vector2() },
  };
  const wire = new T.ShaderMaterial({
    uniforms,
    side: T.DoubleSide,
    vertexShader: `
      uniform mat4 pose[${links}];
      attribute float linkID, tone;
      varying vec3 local;
      varying float glint;
      void main(){
        glint=tone;
        local=(pose[int(linkID)]*vec4(position*.0001,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
      }
    `,
    fragmentShader: `
      ${cut}
      varying float glint;
      void main(){
        vec3 n=normalize(cross(dFdx(local),dFdy(local)));
        clipCorner();
        float light=.015+.028*glint+.14*glint*pow(max(0., n.z),3.);
        gl_FragColor=vec4(vec3(1.,.79,.58)*light,1.);
      }
    `,
  });
  const shadow = new T.ShaderMaterial({
    uniforms: { edge: uniforms.edge },
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec3 local;
      void main(){
        local=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
    fragmentShader: `
      ${cut}
      void main(){
        clipCorner();
        float r=length(local.xy*vec2(2.,3.1));
        gl_FragColor=vec4(.04,.023,.01,.25*(1.-smoothstep(.0,1.,r)));
      }
    `,
  });
  const mesh = new T.Mesh(geometry, wire);
  mesh.scale.setScalar(scale);
  // Positions are in tenths of a millimetre until the shader poses them.
  mesh.frustumCulled = false;
  mesh.raycast = () => {};
  const contact = new T.Mesh(new T.PlaneGeometry(1, 0.66), shadow);
  contact.position.z = 0.006;
  contact.raycast = () => {};
  mesh.add(contact);
  mesh.visible = false;
  maze.add(mesh);

  const events = new Glimpses(maze.userData.walls);
  function reset() {
    mesh.visible = false;
    events.reset();
  }

  function update(now, [worldX, worldY, , yaw, pitch, fov], aspect) {
    const x = seam.x - worldX,
      y = seam.y - worldY;
    const run = events.update(now, x, y, yaw, pitch, fov, aspect);
    if (!run) {
      const changed = mesh.visible;
      mesh.visible = false;
      return changed;
    }
    const age = now - events.since;
    const distance = run.start + age * speed;
    mesh.visible = true;
    mesh.position.set(run.x + distance * run.dx, run.y + distance * run.dy, 0);
    mesh.rotation.z = Math.atan2(run.dy, run.dx);
    const [limit, tilt] = occlusion(run, x, y);
    uniforms.edge.value.set((limit - distance) / scale, tilt);

    // Enter mid-stride so the torso clears the corner first, followed by
    // the planted foot and trailing arm over the next eight frames.
    const frame = (5 + age * 60) % samples;
    const index = Math.floor(frame) * stride;
    const f = frame % 1;
    for (let i = 0; i < stride; i++) {
      pose[i] = motion[index + i] * (1 - f) + motion[index + stride + i] * f;
    }
    return true;
  }
  return { mesh, update, reset };
}
