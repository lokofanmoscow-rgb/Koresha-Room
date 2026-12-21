"""Prepare the two stereo masters for mobile streaming in the Backrooms."""

import argparse
import subprocess
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("handprint", type=Path)
parser.add_argument("people", type=Path)
args = parser.parse_args()


def extract(source, name, title, start, duration):
    # Keep the original MP3 frames. Level matching and fades happen in the
    # player, so trimming the quiet ends needs no second lossy encode.
    subprocess.run(
        [
            "ffmpeg", "-v", "error", "-y", "-ss", str(start), "-i", source,
            "-t", str(duration), "-map", "0:a:0", "-map_metadata", "-1",
            "-c:a", "copy",
            "-metadata", "artist=Kane Parsons", "-metadata", f"title={title}",
            f"docs/{name}.mp3",
        ],
        check=True,
    )


extract(args.handprint, "handprint", "Handprint", 2.8, 306)
extract(args.people, "people-in-san-jose", "People In San Jose", 0.4, 232)
