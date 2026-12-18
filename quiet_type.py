"""Prepare the atlas title, legacy heading and reading type."""
from pathlib import Path
import sys
from fontTools import subset
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont

site = Path(__file__).parent / 'site'
fonts = Path(sys.argv[1]) if len(sys.argv) > 1 else Path('tmp/typetests')
# title_type.py generates the chosen four-character mark, one outline per line.
source = (site / 'brand/lettering.svg').read_text().splitlines()
word = '\n'.join(source[:6]) + '\n</g></svg>\n'
(site / 'brand/changan.svg').write_text(word.replace('长安寺念','长安').replace('922','430',2))
font = TTFont(fonts / 'ZhuqueFangsong-Regular.ttf')
# Retain the spacing and tall silhouettes of the preferred “疏竹” layout.
glyphs = font.getGlyphSet()
title = ['<svg xmlns="http://www.w3.org/2000/svg" width="434" height="208" viewBox="0 0 434 208" role="img" aria-label="闻钟">',
         '<title>闻钟</title>', '<desc>疏竹 · 朱雀仿宋 · 璇玑造字 · SIL OFL 1.1</desc>', '<g fill="#24251f">']
for char, x, width, height in [('闻', 96, 148, 183), ('钟', 335, 161, 188)]:
    glyph = glyphs[font.getBestCmap()[ord(char)]]
    pen, bounds = SVGPathPen(glyphs), BoundsPen(glyphs)
    glyph.draw(pen)
    glyph.draw(bounds)
    l, b, r, t = bounds.bounds
    transform = (f'translate({x} 104) scale({width/(r-l):.7f} {-height/(t-b):.7f}) '
                 f'translate({-(l+r)/2:g} {-(t+b)/2:g})')
    title.append(f'<path transform="{transform}" d="{pen.getCommands()}"/>')
title.append('</g></svg>')
(site / 'brand/wenzhong.svg').write_text('\n'.join(title))
text = ''.join((site / fn).read_text() for fn in [
    'place-reader.js', 'places.js', 'index.html', 'handscroll.js', 'app.js', 'trails.js'
])
full_text = ''.join(p.read_text() for p in site.glob('*.js')) + text
missing = {c for c in full_text if '一' <= c <= '鿿' and ord(c) not in font.getBestCmap()}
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
