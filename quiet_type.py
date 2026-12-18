"""Prepare the two-character geographic heading and the three shorter readings."""
from pathlib import Path
import sys
from fontTools import subset
from fontTools.ttLib import TTFont

site = Path(__file__).parent / 'site'
fonts = Path(sys.argv[1]) if len(sys.argv) > 1 else Path('tmp/typetests')
# title_type.py generates the chosen four-character mark, one outline per line.
source = (site / 'brand/lettering.svg').read_text().splitlines()
word = '\n'.join(source[:6]) + '\n</g></svg>\n'
(site / 'brand/changan.svg').write_text(word.replace('长安寺念','长安').replace('922','430',2))
font = TTFont(fonts / 'ZhuqueFangsong-Regular.ttf')
text = ''.join((site / fn).read_text() for fn in [
    'place-reader.js', 'places.js', 'index.html', 'handscroll.js', 'app.js', 'trails.js'
])
missing = {c for c in text if '一' <= c <= '鿿' and ord(c) not in font.getBestCmap()}
sub = subset.Subsetter()
sub.populate(text=text)
sub.subset(font)
font.flavor = 'woff'
font.save(site / 'jingchu.woff')
# Fall back for rare historical names and place names.
rare = TTFont(fonts / 'wenRegular.ttf')
extra = subset.Subsetter()
assert all(ord(c) in rare.getBestCmap() for c in missing), 'Check CJK fallback subset'
extra.populate(text=''.join(missing))
extra.subset(rare)
rare.flavor = 'woff'
rare.save(site / 'you-bu.woff')
