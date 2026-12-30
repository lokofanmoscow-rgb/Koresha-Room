// Precompute soft shadows and ambient occlusion on Blender's subdivided mesh.
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <embree4/rtcore.h>
#include <fstream>
#include <vector>
using namespace std;
static bool hasDisplay, hasCabinet, hasBalloon, hasComputer, hasSpaten;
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
  float power, width, height;
};
vector<Panel> fixtures;

// Integrate rectangular ceiling diffusers and diffuse interreflection on the
// actual room mesh. Cache hemisphere hits for the next orders of reflection.
Vec product(Vec a, Vec b) { return {a.x * b.x, a.y * b.y, a.z * b.z}; }
Vec cross(Vec a, Vec b) {
  return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x};
}
Vec origin(Vertex v) {
  Vec p = v.pos + v.n * .002f;
  p.z = clamp(p.z, .001f, 3.116f);
  p.x = clamp(p.x, -30.599f, 23.999f);
  p.y = clamp(p.y, -6.599f, 52.799f);
  return p;
}
float panelLight(Vertex v) {
  if (v.kind == 55 || v.n.z < -.999f)
    return 0;
  Vec o = origin(v);
  float sum = 0;
  for (auto &lamp : fixtures) {
    Vec ray = lamp.pos - o;
    float r2 = ray.dot(ray);
    if (r2 > 156 || ray.z < 0 || v.n.dot(ray) < -.68f)
      continue;
    int count = r2 < 16 ? 48 : (r2 < 42 ? 16 : 4);
    float flux = 0;
    for (int i = 0; i < count; ++i) {
      // Stratified low-discrepancy quadrature across the luminous area.
      float u = lamp.width * (((i * 13) % count + .5f) / count - .5f);
      float t = lamp.height * ((i + .5f) / count - .5f);
      Vec d = ray + Vec{u, t, 0};
      float r = d.norm();
      d = d.unit();
      float w = v.n.dot(d) * d.z;
      if (w > 0)
        flux += w * openRay(o, d, r) / (.07f + r * r);
    }
    sum += flux * lamp.power / count;
  }
  return sum;
}

struct Bounce {
  unsigned face;
  float u, v;
};
Bounce hit(Vec p, Vec d, float &nearby) {
  RTCRayHit h{};
  h.ray.org_x = p.x;
  h.ray.org_y = p.y;
  h.ray.org_z = p.z;
  h.ray.dir_x = d.x;
  h.ray.dir_y = d.y;
  h.ray.dir_z = d.z;
  h.ray.mask = ~0u;
  h.ray.tnear = .0004f;
  h.ray.tfar = 68;
  h.hit.geomID = RTC_INVALID_GEOMETRY_ID;
  rtcIntersect1(scene, &h);
  if (h.hit.geomID != RTC_INVALID_GEOMETRY_ID)
    nearby += max(0.f, 1 - h.ray.tfar / .26f);
  if (h.hit.geomID == RTC_INVALID_GEOMETRY_ID ||
      d.dot({h.hit.Ng_x, h.hit.Ng_y, h.hit.Ng_z}) > 0)
    return {~0u, 0, 0};
  return {h.hit.primID, h.hit.u, h.hit.v};
}
void backlight(const vector<Vertex> &vertices, const vector<Quad> &faces,
               vector<Vec> &light) {
  const size_t nv = vertices.size();
  constexpr int samples = 192;
  vector<Bounce> taps(nv * samples);
  vector<Vec> albedo(nv), incident(nv), reflected(nv), next(nv), smooth(nv);
  vector<float> weights(nv), contact(nv);
  for (auto q : faces)
    for (unsigned i : {q.a, q.b, q.c, q.d})
      weights[i]++;
#pragma omp parallel for schedule(dynamic, 64)
  for (size_t i = 0; i < nv; i++) {
    auto v = vertices[i];
    if (v.kind == 55 || v.kind == 51)
      continue;
    // Effective matte reflectance. The base colour of the paper tints
    // both the ceiling and the carpet, even far from the light panels.
    auto reflect = [](float channel) {
      return .052f + .76f * powf(channel / 255, 2.1f);
    };
    albedo[i] = {reflect(v.color.x), reflect(v.color.y), reflect(v.color.z)};
    Vec p = origin(v);
    Vec tangent =
        cross(v.n, abs(v.n.z) > .9f ? Vec{0, 1, 0} : Vec{0, 0, 1}).unit();
    Vec bitangent = cross(v.n, tangent);
    float phase = (unsigned(i) * 2654435761u) * (6.2831853f / 4294967296.f);
    for (int j = 0; j < samples; j++) {
      float a = phase + 2.39996323f * j;
      float r2 = (j + .5f) / samples;
      Vec d = (tangent * cosf(a) + bitangent * sinf(a)) * sqrtf(r2) +
              v.n * sqrtf(1 - r2);
      taps[i * samples + j] = hit(p, d, contact[i]);
    }
    light[i] = incident[i] = Vec{1.f, 1.f, .915f} * (2.12f * panelLight(v));
  }
  for (int bounce = 0; bounce < 5; bounce++) {
#pragma omp parallel for
    for (size_t i = 0; i < nv; i++)
      reflected[i] = product(incident[i], albedo[i]);
#pragma omp parallel for
    for (size_t i = 0; i < nv; i++) {
      if (vertices[i].kind == 55 || vertices[i].kind == 51)
        continue;
      Vec sum{};
      for (int j = 0; j < samples; j++) {
        auto [face, u, v] = taps[i * samples + j];
        if (face == ~0u)
          continue;
        auto q = faces[face];
        Vec lo = reflected[q.a] * (1 - u) + reflected[q.b] * u;
        Vec hi = reflected[q.d] * (1 - u) + reflected[q.c] * u;
        sum = sum + lo * (1 - v) + hi * v;
      }
      next[i] = sum * (1.f / samples);
    }
    // Only filter indirect light. Duplicated vertices keep corners, chair
    // feet, and the edges of straight door jambs sharp.
    for (int pass = 0; pass < 2; pass++) {
      fill(smooth.begin(), smooth.end(), Vec{});
      for (auto q : faces) {
        Vec avg = (next[q.a] + next[q.b] + next[q.c] + next[q.d]) * .25f;
        for (unsigned j : {q.a, q.b, q.c, q.d})
          smooth[j] = smooth[j] + avg;
      }
      for (size_t i = 0; i < nv; i++)
        if (weights[i])
          next[i] = next[i] * .23f + smooth[i] * (.77f / weights[i]);
    }
    incident.swap(next);
    for (size_t i = 0; i < nv; i++)
      light[i] = light[i] + incident[i];
  }
  for (size_t i = 0; i < nv; i++) {
    if (vertices[i].kind == 55) {
      light[i] = {1, 1, 1};
      continue;
    }
    if (vertices[i].kind == 51) {
      light[i] = {.87f, .9f, .95f};
      continue;
    }
    Vec c = light[i];
    // Exposure with a gentle highlight shoulder, shared by Blender and WebGL.
    float luma = .25f * c.x + .65f * c.y + .10f * c.z;
    Vec balanced = c * .72f + Vec{1, 1, 1} * (luma * .28f);
    // Keep distinct pools of fluorescent light, with warmer deep shadows.
    float shade = 1.f / (1.f + 32.f * luma * luma);
    float contrast = (1.f - .53f * shade) * 1.20f * luma / (luma + .15f);
    const auto &v = vertices[i];
    float proximity = contact[i] / samples;
    float occlusion = 1.f - proximity * (v.kind == 53 ? .82f : .45f);
    float exposure = 1.32f * contrast * occlusion / (1 + .53f * luma);
    Vec exposed =
        product(balanced, {1.f, 1.027f - .27f * shade, .91f - .52f * shade}) *
            exposure +
        Vec{.009f, .006f, .002f};
    // Spilled light in the stepped ceiling frames softens bright edges.
    if (v.kind == 54 || (v.kind == 58 && v.pos.z > 3.10f)) {
      float halo = .06f * min(1.f, luma * 1.6f);
      for (auto lamp : fixtures) {
        Vec r = lamp.pos - v.pos;
        if (abs(r.x) > 1.65f || abs(r.y) > 1.65f)
          continue;
        float dx = max(0.f, abs(r.x) - lamp.width * .5f);
        float dy = max(0.f, abs(r.y) - lamp.height * .5f);
        float d2 = dx * dx + dy * dy;
        halo += .08f * expf(-4 * d2) + .14f * expf(-78 * d2);
      }
      exposed = exposed + Vec{1.f, 1.03f, 1.02f} * halo;
    }
    auto gamma = [](float c) { return powf(c, 1 / 2.2f); };
    light[i] = {gamma(exposed.x), gamma(exposed.y), gamma(exposed.z)};
  }
}

Vec lighting(Vertex v) {
  Vec p = v.pos, n = v.n;
  int k = v.kind;
  if (k == 51)
    return {.87f, .9f, .95f};
  // A continuous diffuse finish on the air conditioner. Its fascia should
  // not receive shadows from the raised thermostat and logo.
  if (k == 74) {
    float shade = .91f + .07f * max(0.f, -n.y) + .045f * n.z;
    return {shade, shade, .99f * shade};
  }
  if (k == 79)
    return {1.65f, 1.43f, 1.08f};
  if (k == 71)
    return {1.8f, 1.8f, 1.8f};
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
  bool gallery =
      !(hasDisplay || hasCabinet || hasBalloon || hasComputer || hasSpaten);
  Vec lamp = (gallery ? Vec{2.36, -2.50, 1.7} : Vec{-2.28, -2.16, 1.7}) - p;
  light = light +
          Vec{1, .53, .18} * (ao * (.23 + .82 * max(0.f, n.dot(lamp.unit()))) /
                              (.21 + lamp.dot(lamp) * 2.1));
  for (int i = 0; i < (gallery ? 5 : hasSpaten || hasDisplay ? 1 : 4); ++i) {
    float x = gallery     ? (i - 2) * 1.03f
              : hasDisplay ? .91f
              : hasSpaten ? -1.03f
                          : (i - 1.5f) * 1.16f;
    float dz = (hasDisplay ? 2.58f : 3.f) - p.z, dx = p.x - x;
    if (dz < 0)
      continue;
    float f = expf(-(dx * dx + 2.7 * (p.y - 2.89) * (p.y - 2.89)) /
                   (.054 + .11 * dz)) *
              .99 / (.7 + dz * .47);
    light = light + Vec{1, .715, .405} * (ao * f);
  }
  if (k == 24 || k == 25) {
    // Broad soft light from the front and recessed strips under each shelf.
    float inside = clamp((3.f - p.x) * 1.5f, 0.f, 1.f);
    float fill = .27f + .73f * ao;
    Vec key = Vec{-.82f, .34f, .52f}.unit();
    float diffuse = max(0.f, n.dot(key));
    float level = (.50f + .62f * diffuse) * (.65f + .35f * inside);
    light = light * .38f + Vec{1.f, .973f, .92f} * (fill * level);
  }
  auto posterLight = [&](float offset, float depth, float height = 2.56f) {
    float dz = height - p.z;
    if (dz <= 0.f) return;
    float f = expf(-(offset * offset + 4 * depth * depth) /
                   (.095f + .16f * dz)) / (.6f + dz);
    light = light + Vec{1, .72, .44} * (ao * f);
  };
  if (p.z < 2.56f) {
    if (hasSpaten && p.y < -2.3f)
      for (float x : {-.72f, .70f})
        posterLight(p.x - x, 2.9f + p.y);
    if (hasDisplay && p.x > 2.4f)
      posterLight(p.y - 1.18f, 3.f - p.x);
    if (hasBalloon && p.x > 2.4f)
      for (float y : {1.40f, 0.f, -1.315f})
        posterLight(p.y - y, 3.f - p.x);
    if (hasComputer && p.x > 2.4f)
      for (float y : {.77f, -.77f})
        posterLight(p.y - y, 3.f - p.x);
    if (hasCabinet && p.x > 2.4f)
      posterLight(p.y, 3.f - p.x);
  }
  if (hasCabinet) {
    if (p.y < -2.3f)
      for (float x : {.49f, -1.11f})
        posterLight(p.x - x, 2.9f + p.y, 2.90f);
    // Amber evening light from the large west window.
    light = light +
            Vec{.41f, .15f, .035f} * (day + .36f * sun + .17f * proximity * ao);
    if (p.y > 2.28 && p.z < 1.53 && abs(p.x - .62f) < .37f) {
      float wash = max(0.f, -n.y) * .45f + max(0.f, n.z) * .18f;
      light = light + Vec{1, .85, .58} * (ao * (.44f + wash));
    }
  }
  if (gallery) {
    Vec screen = Vec{2.65, .75, 1.2} - p;
    float glow = (.15f + max(0.f, screen.unit().dot(n))) / (1 + 8 * screen.dot(screen));
    light = light + Vec{.055f, .18f, .26f} * glow * ao;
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
  // No artificial fill for the unlit prints above the two sofas.
  bool unlitPrint = hasDisplay && (k == 27 || k == 29);
  if ((!unlitPrint && k >= 27 && k <= 30) || k == 10 || k == 64 ||
      k == 72 || k == 20 || k == 21 || (k >= 14 && k <= 17))
    light = light * .43 + Vec{.68, .64, .59};
  if (k == 34 && p.z < .821f)
    light = light * (.44f + .56f * ao);
  if (k == 37 || k == 38 || k == 62 || k == 63)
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
  hasSpaten = any_of(v.begin(), v.end(), [](const Vertex &p) { return p.kind == 65; });
  hasDisplay =
      any_of(v.begin(), v.end(), [](const Vertex &p) { return p.kind == 25; });
  hasCabinet =
      any_of(v.begin(), v.end(), [](const Vertex &p) { return p.kind == 37; });
  hasBalloon =
      any_of(v.begin(), v.end(), [](const Vertex &p) { return p.kind == 40; });
  hasComputer =
      any_of(v.begin(), v.end(), [](const Vertex &p) { return p.kind == 48; });
  // Keep the movable props, lettering and AC display out of shadow and AO rays.
  q.erase(remove_if(q.begin(), q.end(),
                    [&](const Quad &face) {
                      int layer = v[face.a].kind;
                      return layer == 8 || layer == 37 || layer == 38 ||
                             (layer >= 93 && layer <= 99) ||
                             layer == 51 || layer == 55 || layer == 62 ||
                             layer == 63 || layer == 74 || layer == 78 ||
                             (layer >= 65 && layer <= 71) ||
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
  if (maze) {
    backlight(v, q, light);
  } else {
#pragma omp parallel for schedule(dynamic, 128)
    for (unsigned i = 0; i < nv; i++)
      light[i] = lighting(v[i]);
  }
  ofstream out("build/light.bin", ios::binary);
  out.write((char *)light.data(), nv * sizeof(Vec));
}
