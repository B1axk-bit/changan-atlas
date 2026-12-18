#!/bin/sh
# Open source masters in FONT_DIR. The site and both books only ship the web subsets.
set -eu
cd "$(dirname "$0")"
font_dir=${FONT_DIR:-tmp/typetests}
letters=$(mktemp)
trap 'rm -f "$letters"' EXIT
cat site/index.html site/*.js site/*.css > "$letters"
make_web_font() {
  pyftsubset "$font_dir/$1.ttf" --text-file="$letters" --flavor=woff --no-hinting --output-file="site/$2.woff"
}
make_web_font LongCang longcang
make_web_font ZhuqueFangsong-Regular zhuque
make_web_font wenRegular wenkai
python title_type.py "$font_dir"
