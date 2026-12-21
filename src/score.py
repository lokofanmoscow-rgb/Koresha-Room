"""Prepare the two stereo masters for mobile streaming in the Backrooms."""

import argparse
import subprocess
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("handprint", type=Path)
parser.add_argument("people", type=Path)
args = parser.parse_args()


def encode(source, name, title, start, duration, gain):
    # The originals measure -9.6 and -12.4 LUFS. Keep the internal dynamics
    # intact and let the quiet tails fall into the continuous ballast hum.
    filters = (
        f"atrim=start={start}:duration={duration},asetpts=PTS-STARTPTS,"
        f"volume={gain}dB,afade=t=in:d=0.1,afade=t=out:st={duration - 1}:d=1"
    )
    subprocess.run(
        [
            "ffmpeg", "-v", "error", "-y", "-i", source,
            "-map", "0:a:0", "-map_metadata", "-1", "-af", filters,
            "-c:a", "libmp3lame", "-b:a", "192k",
            "-metadata", "artist=Kane Parsons", "-metadata", f"title={title}",
            f"docs/{name}.mp3",
        ],
        check=True,
    )


encode(args.handprint, "handprint", "Handprint", 2.8, 306, -2.8)
encode(args.people, "people-in-san-jose", "People In San Jose", 0.4, 232, 0)
