// Look up official previews when the record comes into view. Their CDN URLs expire.
// JSONP stays in an isolated frame with no access to the room or its storage.
const button = document.querySelector("#vinyl");
const status = document.querySelector("#track");
const link = status.querySelector("a");
const query = encodeURIComponent("Макс Корж Жить в кайф");
const apple =
  "https://itunes.apple.com/search?term=" +
  query +
  "&entity=song&limit=20&callback=receive&country=";
const deezer =
  "https://api.deezer.com/search?q=" + query + "&output=jsonp&callback=receive";
const normalize = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-zа-яё]/g, "");

function match(response) {
  for (const item of response?.results || response?.data || []) {
    const title = normalize(item.trackName || item.title);
    const artist = normalize(item.artistName || item.artist?.name);
    if (!["макскорж", "maxkorzh", "makskorzh"].includes(artist)) continue;
    if (!["житьвкайф", "zhitvkayf", "zhitvkaif"].includes(title)) continue;
    const audio = item.previewUrl || item.preview;
    const page = item.trackViewUrl || item.link;
    if (
      !/^https:\/\/[\w.-]+\.(mzstatic\.com|apple\.com|dzcdn\.net|deezer\.com)\//i.test(
        audio,
      )
    )
      continue;
    if (!/^https:\/\/[\w.-]+\.(apple|deezer)\.com\//i.test(page)) continue;
    return { audio, page, provider: item.previewUrl ? "iTunes" : "Deezer" };
  }
  return null;
}

function catalog(endpoint) {
  return new Promise((resolve, reject) => {
    const frame = document.createElement("iframe");
    frame.hidden = true;
    frame.setAttribute("sandbox", "allow-scripts");
    function finish(track) {
      clearTimeout(timeout);
      window.removeEventListener("message", receive);
      frame.remove();
      if (track) resolve(track);
      else reject(new Error("Preview unavailable"));
    }
    const timeout = setTimeout(() => finish(null), 6500);
    function receive(event) {
      if (event.source === frame.contentWindow) finish(match(event.data));
    }
    window.addEventListener("message", receive);
    frame.srcdoc =
      '<script>function receive(data){parent.postMessage(data,"*")}<\/script>' +
      '<script src="' +
      endpoint +
      '" onerror="receive(null)"><\/script>';
    document.body.append(frame);
  });
}

let local = null;
let candidates,
  expires = 0,
  current,
  clearMessage;
const unavailable =
  "Фрагмент недоступен. Нажмите на пластинку, чтобы повторить.";
function prepare() {
  if (local || (candidates && Date.now() < expires)) return;
  expires = Date.now() + 180000;
  candidates = [];
  for (const endpoint of [apple + "kz", deezer, apple + "us"]) {
    const entry = {};
    entry.ready = catalog(endpoint).then(
      (track) => (entry.track = track),
      () => null,
    );
    candidates.push(entry);
  }
}
function message(text, track) {
  clearTimeout(clearMessage);
  status.hidden = !text;
  status.querySelector("span").textContent = text;
  link.hidden = !track;
  if (track) {
    link.textContent = track.provider + " ↗";
    link.href = track.page;
  } else if (text)
    clearMessage = setTimeout(() => (status.hidden = true), 5000);
}
function stop(note = "") {
  const prior = current;
  current = null;
  clearTimeout(prior?.timeout);
  prior?.audio?.pause();
  button.textContent = "▶︎ " + (local?.action ?? "Включить песню");
  button.setAttribute("aria-pressed", "false");
  vinyl.playing = false;
  vinyl.onchange();
  message(note);
}
// The local tracks are served alongside the room. Keep them out of the initial
// download and start playback inside the tap event for mobile browsers.
function select(source, title, action) {
  if (source === (local?.source ?? null)) return;
  local = source ? {source, title, action} : null;
  stop();
}
async function playLocal() {
  const audio = new Audio(local.source);
  const session = { audio };
  current = session;
  button.textContent = "Загрузка…";
  const failed = () => {
    if (session === current) stop("Не удалось включить запись. Нажмите ещё раз.");
  };
  audio.onerror = failed;
  audio.onended = audio.onpause = () => {
    if (session === current) stop();
  };
  audio.onplaying = () => {
    if (session !== current) return audio.pause();
    button.textContent = "■ Остановить";
    button.setAttribute("aria-pressed", "true");
    message(local.title);
    vinyl.playing = true;
    vinyl.onchange();
  };
  try {
    await audio.play();
  } catch {
    failed();
  }
}
async function toggle() {
  if (current) return stop();
  if (local) return playLocal();
  prepare();
  current = { sources: candidates, tried: new Set() };
  button.textContent = "Загрузка…";
  return tryPreview(current);
}
async function tryPreview(session) {
  // Start directly inside the tap on iOS if the URL is already known.
  const usable = (track) => track && !session.tried.has(track.audio);
  let track = session.sources.map((entry) => entry.track).find(usable);
  if (!track) {
    track = await Promise.any(
      session.sources.map(async (entry) => {
        const result = await entry.ready;
        if (!usable(result)) throw new Error("No other preview");
        return result;
      }),
    ).catch(() => null);
  }
  if (current !== session) return;
  if (!track) {
    expires = 0;
    return stop(unavailable);
  }
  session.tried.add(track.audio);
  const audio = new Audio(track.audio);
  session.audio = audio;
  function failed() {
    if (session !== current || session.audio !== audio) return;
    clearTimeout(session.timeout);
    session.audio = null;
    audio.pause();
    if (vinyl.playing) stop(unavailable);
    else tryPreview(session);
  }
  session.timeout = setTimeout(failed, 7500);
  audio.onerror = failed;
  audio.onended = audio.onpause = () => {
    if (current === session && session.audio === audio) stop();
  };
  audio.onplaying = () => {
    if (current !== session || session.audio !== audio) return audio.pause();
    if (vinyl.playing) return;
    clearTimeout(session.timeout);
    session.timeout = setTimeout(() => {
      if (current === session && session.audio === audio) stop();
    }, 30000);
    button.textContent = "■ Остановить";
    button.setAttribute("aria-pressed", "true");
    message("Макс Корж · Жить в кайф · Фрагмент от", track);
    vinyl.playing = true;
    vinyl.onchange();
  };
  try {
    await audio.play();
  } catch (error) {
    if (session !== current) return;
    if (error.name === "NotAllowedError")
      stop("Коснитесь пластинки ещё раз для запуска звука");
    else failed();
  }
}
export { message as trackMessage };
export const vinyl = { select, prepare, toggle, playing: false, onchange: () => {} };
