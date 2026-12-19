"""Bundle the static room into a single HTML file without a server."""

from pathlib import Path
import base64, json, mimetypes, subprocess

docs = Path("docs")
build = Path("build")
build.mkdir(exist_ok=True)
assets = {}
for path in [docs / "room.bin", *(docs / "art").glob("*")]:
    mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    assets[str(path.relative_to(docs))] = (
        "data:" + mime + ";base64," + base64.b64encode(path.read_bytes()).decode()
    )
source = Path("src/viewer.js").read_text()
for expression in ['"art/" + type + ".jpg"', '"art/" + name', '"room.bin?v=7"']:
    assert expression in source
    key = '"room.bin"' if expression.startswith('"room.bin') else expression
    source = source.replace(expression, f"files[{key}]")
js = subprocess.check_output(
    ["../node_modules/.bin/esbuild", "--bundle", "--target=es2020", "--minify"],
    cwd="src",
    input=source.encode(),
).decode()
css = (docs / "room.css").read_text().replace("url(art/friends.jpg)", "var(--friends)")
for name in ("album.jpg", "stamp.jpg", "pub.jpg"):
    url = f"url(art/{name})"
    assert url in css
    css = css.replace(url, f"url({assets.pop('art/' + name)})")
html = (
    (docs / "index.html")
    .read_text()
    .replace(
        '<link rel="stylesheet" href="room.css?v=8" />', "<style>" + css + "</style>"
    )
)
code = (
    "const files="
    + json.dumps(assets)
    + ';document.body.style.setProperty("--friends","url("+files["art/friends.jpg"]+")");'
    + js
)
html = html.replace(
    '<script defer src="room.js?v=8"></script>', "<script>" + code + "</script>"
)
(build / "Koresha-Room.html").write_text(
    html + "<!--" + (docs / "credits.txt").read_text() + "-->"
)
