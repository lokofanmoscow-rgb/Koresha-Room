// Precompute soft shadows and ambient occlusion on Blender's subdivided mesh.
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <embree4/rtcore.h>
#include <fstream>
#include <vector>
using namespace std;
static bool hasDisplay, hasCabinet, hasBalloon, hasComputer;
struct Vec {
  float x, y, z;
  Vec operator+(Vec b) const { return {x + b.x, y + b.y, z + b.z}; }
  Vec operator-(Vec b) const { return {x - b.x, y - b.y, z - b.z}; }
  Vec operator*(float s) const { return {x * s, y * s, z * s}; }
  float dot(Vec b) const { return x * b.x + y * b.y + z * b.z; }
  float norm() const { return sqrtf(dot(*this)); }
  Vec unit() const { return *this * (1.f / max(.0001f, norm())); }
};
struct Vertex {
  Vec pos, n;
  float u, v;
  Vec color;
  float kind;
};
struct Quad {
  unsigned a, b, c, d;
};
RTCScene scene;
float openRay(Vec o, Vec d, float dist) {
  RTCRay ray{};
  ray.org_x = o.x;
  ray.org_y = o.y;
  ray.org_z = o.z;
  ray.dir_x = d.x;
  ray.dir_y = d.y;
  ray.dir_z = d.z;
  ray.tnear = .0005f;
  ray.tfar = dist;
  ray.mask = ~0u;
  rtcOccluded1(scene, &ray);
  return ray.tfar >= 0;
}
const int S = 80;
Vec sphere[S];
struct Panel {
  Vec pos;
  float power;
};
vector<Panel> fixtures;

// The large room has no daylight. Integrate the visible part of each local
// diffuser and use longer probes for the warm, low-frequency bounced light.
Vec backlight(Vertex v) {
  if (v.kind == 55)
    return {1, 1, 1};
  Vec p = v.pos, n = v.n, o = p + n * .002f;
  float contact = 0, space = 0, key = 0, fill = 0, halo = 0;
  for (int i = 0; i < 48; i++) {
    Vec d = sphere[(i * 23) % S];
    float w = n.dot(d);
    if (w < 0) {
      d = d * (-1);
      w = -w;
    }
    contact += w * openRay(o, d, .36f);
    if (i % 3 == 0)
      space += w * openRay(o, d, 1.35f);
  }
  contact = min(1.f, contact / 24);
  space = min(1.f, space / 8);
  for (auto &lamp : fixtures) {
    Vec ray = lamp.pos - o;
    bool crosswise = abs(lamp.pos.x - 12.9f) < .01f;
    float r2 = ray.dot(ray);
    if (r2 > 56)
      continue;
    // Ambient samples below the grid also light the ceiling.
    Vec low = Vec{0, 0, -.55f} + ray;
    float breadth = 1 / (1 + .18f * low.dot(low));
    if (openRay(o, low.unit(), low.norm())) {
      fill += breadth * breadth * lamp.power;
      if (v.kind == 54) {
        float dx = max(0.f, abs(ray.x) - (crosswise ? .53f : .25f));
        float dy = max(0.f, abs(ray.y) - (crosswise ? .25f : .53f));
        halo += expf(-9.f * (dx * dx + dy * dy));
      }
    }
    if (ray.z < .01f || n.dot(ray) < -.64f)
      continue;
    float sum = 0;
    int count = r2 < 16 ? 12 : 4;
    for (int i = 0; i < count; i++) {
      float u = .52f * ((i * 5 % count + .5f) / count - .5f);
      float t = 1.09f * ((i + .5f) / count - .5f);
      Vec d = ray + (crosswise ? Vec{t, u, 0} : Vec{u, t, 0});
      float length = d.norm();
      d = d.unit();
      float w = max(0.f, d.dot(n)) * d.z;
      if (w > 0)
        sum += w * openRay(o, d, length) / (.48f + length * length);
    }
    key += sum * lamp.power / count;
  }
  float f = 1 - expf(-fill * 1.04f);
  float occlusion = (.10f + .90f * contact) * (.64f + .36f * space);
  float bounce = (.015f + .46f * f) * occlusion;
  float direct = key * 1.18f;
  if (p.x >= 11.39f && p.x <= 14.41f && p.y > 4.8f) {
    // Deeper shadows after leaving the bright hall.
    bounce *= .33f + .67f * f;
  }
  Vec color = Vec{1.13, .96, .64} * bounce + Vec{1.08, 1.02, .92} * direct;
  if (v.kind == 54)
    color =
        color + Vec{.25, .21, .115} * (f * contact) + Vec{.30, .36, .46} * halo;
  return {sqrtf(color.x), sqrtf(color.y), sqrtf(color.z)};
}

Vec lighting(Vertex v) {
  Vec p = v.pos, n = v.n;
  int k = v.kind;
  if (k == 51)
    return {.87f, .9f, .95f};
  if (k == 8)
    return {1.1f, 1.1f, 1.1f};
  if (k == 11)
    return {1.08, 1.08, 1.08};
  if (k == 4)
    return {1.38, 1.24, 1.03};
  Vec o = p + n * .0012;
  float ao = 0, amb = 0, day = 0, sun = 0;
  for (int i = 0; i < S; i++) {
    Vec r = sphere[i];
    float h = r.dot(n);
    if (h < 0) {
      r = r * (-1);
      h = -h;
    }
    ao += 2 * h * openRay(o, r, .41f);
    if (i % 2 == 0) {
      Vec to = Vec{-2.73f, .57f, 1.95f} + Vec{0, r.y * 1.38f, r.z * .94f} - p;
      Vec dir = to.unit();
      float f = max(0.f, n.dot(dir));
      day += f * openRay(o, dir, to.norm()) / (1 + to.dot(to) * .24f);
      Vec l = (Vec{-1, -.47, .54} + r * .022).unit();
      float t = (-3.135f - p.x) / l.x;
      Vec w = p + l * t;
      if (l.dot(n) > 0 && w.y > -.95 && w.y < 2.1 && w.z > .9 && w.z < 2.87 &&
          t > 0)
        sun += l.dot(n) * openRay(o, l, t);
    }
  }
  ao = min(1.f, ao / S);
  day *= 2.f / S;
  sun *= 2.f / S;
  if (hasComputer) {
    day *= .23f;
    sun = 0.f;
  }
  float up = n.z * .16f + .84f;
  float proximity =
      expf(-.68f * (p.x + 3.05f) - .15f * (p.y - .57f) * (p.y - .57f));
  float top = expf(-.18f * (p.x * p.x + p.y * p.y));
  Vec light =
      Vec{.51, .419, .348} * ((.13 + .87 * ao) * up * (.84 + .3 * top)) +
      Vec{.32, .42, .49} * (proximity * ao) + Vec{1.08, 1.19, 1.29} * day +
      Vec{1.56, 1.19, .67} * sun;
  Vec lamp = (hasDisplay || hasCabinet || hasBalloon || hasComputer ? Vec{-2.28, -2.16, 1.7}
                                       : Vec{2.32, 2.31, 1.7}) -
             p;
  light = light +
          Vec{1, .53, .18} * (ao * (.23 + .82 * max(0.f, n.dot(lamp.unit()))) /
                              (.21 + lamp.dot(lamp) * 2.1));
  for (float x : {-1.74f, -.58f, .58f, 1.74f}) {
    float dz = 3 - p.z, dx = p.x - x;
    if (dz < 0)
      continue;
    float f = expf(-(dx * dx + 2.7 * (p.y - 2.89) * (p.y - 2.89)) /
                   (.054 + .11 * dz)) *
              .99 / (.7 + dz * .47);
    light = light + Vec{1, .715, .405} * (ao * f);
  }
  if (k == 24 || k == 25) {
    // Broad soft light from the front and recessed strips under each shelf.
    float inside = clamp((2.9f - p.y) * 1.5f, 0.f, 1.f);
    float fill = .27f + .73f * ao;
    Vec key = Vec{-.34f, -.82f, .52f}.unit();
    float diffuse = max(0.f, n.dot(key));
    float level = (.50f + .62f * diffuse) * (.65f + .35f * inside);
    light = light * .38f + Vec{1.f, .973f, .92f} * (fill * level);
  }
  auto posterLight = [&](float offset, float depth) {
    float dz = 2.56f - p.z;
    float f = expf(-(offset * offset + 4 * depth * depth) /
                   (.095f + .16f * dz)) / (.6f + dz);
    light = light + Vec{1, .72, .44} * (ao * f);
  };
  if (p.z < 2.56f) {
    if (hasDisplay && p.x > 2.4f)
      for (float y : {1.52f, .08f, -1.5f})
        posterLight(p.y - y, 3.f - p.x);
    if (hasBalloon && p.x > 2.4f)
      for (float y : {1.40f, 0.f, -1.315f})
        posterLight(p.y - y, 3.f - p.x);
    if (hasComputer && p.x > 2.4f)
      for (float y : {.77f, -.77f})
        posterLight(p.y - y, 3.f - p.x);
    if (hasCabinet && p.x > 2.4f)
      posterLight(p.y, 3.f - p.x);
    if (hasCabinet && p.y < -2.3f)
      for (float x : {.49f, -1.11f})
        posterLight(p.x - x, 2.9f + p.y);
  }
  if (hasCabinet) {
    // Amber evening light from the large west window.
    light = light +
            Vec{.41f, .15f, .035f} * (day + .36f * sun + .17f * proximity * ao);
    if (p.y > 2.28 && p.z < 1.53 && abs(p.x - .62f) < .37f) {
      float wash = max(0.f, -n.y) * .45f + max(0.f, n.z) * .18f;
      light = light + Vec{1, .85, .58} * (ao * (.44f + wash));
    }
  }
  if (hasComputer) {
    Vec screen = Vec{-.28f, -2.6f, 1.21f} - p;
    float glow = (.15f + max(0.f, screen.unit().dot(n))) / (1 + 8 * screen.dot(screen));
    light = light + Vec{.16f, .66f, .56f} * (glow * ao)
                  + Vec{.57f, .42f, .28f} * (top * ao * up);
  }
  if ((k >= 31 && k <= 35) || (k >= 39 && k <= 47) || k == 49 || k == 50) {
    float key = max(0.f, n.dot(Vec{-.48f, -.79f, .63f}.unit()));
    float fill = (.34f + .66f * ao) * (.49f + .55f * key);
    light = light * .36f + Vec{1, .98, .955} * fill;
  }
  if ((k >= 28 && k <= 30) || k == 10 || k == 20 || k == 21 ||
      (k >= 14 && k <= 17))
    light = light * .43 + Vec{.68, .64, .59};
  if (k == 34 && p.z < .821f)
    light = light * (.44f + .56f * ao);
  if (k == 37 || k == 38)
    light = light * .38f + Vec{.55f, .49f, .41f};
  if (k == 12 || k == 13)
    light = light * .61 + Vec{.49, .47, .44};
  return {sqrtf(light.x), sqrtf(light.y), sqrtf(light.z)};
}
int main() {
  ifstream in("build/mesh.bin", ios::binary);
  unsigned nv, nq;
  in.read((char *)&nv, 4);
  in.read((char *)&nq, 4);
  if (!in)
    return 1;
  vector<Vertex> v(nv);
  vector<Quad> q(nq);
  in.read((char *)v.data(), nv * sizeof(Vertex));
  in.read((char *)q.data(), nq * sizeof(Quad));
  if (!in)
    return 2;
  bool maze = nv && v[0].kind >= 51;
  if (maze) {
    ifstream panels("build/panels.bin", ios::binary);
    Panel panel;
    while (panels.read((char *)&panel, sizeof(panel)))
      fixtures.push_back(panel);
    if (fixtures.empty())
      return 3;
  }
  hasDisplay =
      any_of(v.begin(), v.end(), [](const Vertex &p) { return p.kind == 25; });
  hasCabinet =
      any_of(v.begin(), v.end(), [](const Vertex &p) { return p.kind == 37; });
  hasBalloon =
      any_of(v.begin(), v.end(), [](const Vertex &p) { return p.kind == 40; });
  hasComputer =
      any_of(v.begin(), v.end(), [](const Vertex &p) { return p.kind == 48; });
  // Omit lettering and the movable cupboard front from shadow and AO rays.
  q.erase(remove_if(q.begin(), q.end(),
                    [&](const Quad &face) {
                      int layer = v[face.a].kind;
                      return layer == 8 || layer == 37 || layer == 38 ||
                             layer == 51 || layer == 55 ||
                             (layer == 58 && v[face.a].pos.z > 3.10f);
                    }),
          q.end());
  auto device = rtcNewDevice("threads=4");
  scene = rtcNewScene(device);
  auto geom = rtcNewGeometry(device, RTC_GEOMETRY_TYPE_QUAD);
  rtcSetSharedGeometryBuffer(geom, RTC_BUFFER_TYPE_VERTEX, 0, RTC_FORMAT_FLOAT3,
                             v.data(), 0, sizeof(Vertex), nv);
  rtcSetSharedGeometryBuffer(geom, RTC_BUFFER_TYPE_INDEX, 0, RTC_FORMAT_UINT4,
                             q.data(), 0, sizeof(Quad), q.size());
  rtcCommitGeometry(geom);
  rtcAttachGeometry(scene, geom);
  rtcReleaseGeometry(geom);
  rtcCommitScene(scene);
  for (int i = 0; i < S; i++) {
    float t = i * 2.39996323f, z = (i + .5f) * 2 / S - 1, r = sqrtf(1 - z * z);
    sphere[i] = {r * cosf(t), r * sinf(t), z};
  }
  vector<Vec> light(nv);
#pragma omp parallel for schedule(dynamic, 128)
  for (unsigned i = 0; i < nv; i++)
    light[i] = maze ? backlight(v[i]) : lighting(v[i]);
  ofstream out("build/light.bin", ios::binary);
  out.write((char *)light.data(), nv * sizeof(Vec));
}
