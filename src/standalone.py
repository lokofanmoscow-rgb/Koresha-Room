"""Bundle the static room into a single HTML file without a server."""

from pathlib import Path
import base64, json, mimetypes, subprocess

docs = Path("docs")
build = Path("build")
build.mkdir(exist_ok=True)
assets = {}
for path in [
    docs / "kirill.bin",
    docs / "room.bin",
    docs / "cat.bin",
    docs / "valera.bin",
    docs / "damir.bin",
    docs / "slava.bin",
    docs / "sergey.bin",
    docs / "backrooms.bin",
    docs / "lift.bin",
    docs / "runner.bin",
    docs / "meadow.bin",
    docs / "comfort-chain.mp3",
    docs / "goodbye.mp3",
    docs / "buryatia.mp3",
    docs / "svetlaya-polosa.mp3",
    docs / "handprint.mp3",
    docs / "people-in-san-jose.mp3",
    *(docs / "art").glob("*"),
]:
    mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    assets[str(path.relative_to(docs))] = (
        "data:" + mime + ";base64," + base64.b64encode(path.read_bytes()).decode()
    )
source = Path("src/viewer.js").read_text()
for expression in [
    '"art/landscape.jpg?v=30"',
    '"art/damir.jpg?v=22"',
    '"art/loko.jpg?v=21"',
    '"art/standings-epl.jpg?v=62"',
    '"art/" + name',
    '"kirill.bin?v=35"',
    '"room.bin?v=51"',
    '"cat.bin?v=38"',
    '"valera.bin?v=57"',
    '"damir.bin?v=58"',
    '"slava.bin?v=35"',
    '"sergey.bin?v=23"',
    '"backrooms.bin?v=48"',
    '"lift.bin?v=39"',
    '"runner.bin?v=44"',
    '"meadow.bin?v=60"',
    '"comfort-chain.mp3"',
    '"goodbye.mp3"',
    '"buryatia.mp3"',
    '"svetlaya-polosa.mp3"',
    '"handprint.mp3?v=25"',
    '"people-in-san-jose.mp3?v=25"',
]:
    assert expression in source
    key = expression.split("?v=")[0] + '"' if "?v=" in expression else expression
    source = source.replace(expression, f"files[{key}]")
js = subprocess.check_output(
    ["../node_modules/.bin/esbuild", "--bundle", "--target=es2020", "--minify"],
    cwd="src",
    input=source.encode(),
).decode()
css = (docs / "room.css").read_text().replace("url(art/friends.jpg)", "var(--friends)")
css = css.replace("url(art/kirill.jpg)", "var(--kirill)")
html = (
    (docs / "index.html")
    .read_text()
    .replace(
        '<link rel="stylesheet" href="room.css?v=61" />', "<style>" + css + "</style>"
    )
)
code = (
    "const files="
    + json.dumps(assets)
    + ';document.body.style.setProperty("--kirill","url("+files["art/kirill.jpg"]+")");'
    + ';document.body.style.setProperty("--friends","url("+files["art/friends.jpg"]+")");'
    + js
)
html = html.replace(
    '<script defer src="room.js?v=62"></script>', "<script>" + code + "</script>"
)
(build / "Koresha-Room.html").write_text(
    html + "<!--" + (docs / "credits.txt").read_text() + "-->"
)
