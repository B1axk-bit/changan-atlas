"""Regenerate the small type set and the vertical wordmark for jingchu.html."""
from pathlib import Path
import sys
from fontTools import subset
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont

site = Path(__file__).parent / 'site'
fonts = Path(sys.argv[1]) if len(sys.argv) > 1 else Path('tmp/typetests')
font = TTFont(fonts / 'ZhuqueFangsong-Regular.ttf')
glyphs = font.getGlyphSet()
out = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 928" width="180" height="928" role="img" aria-label="长安静处">',
       '<title>长安静处</title>', '<desc>疏竹 · 朱雀仿宋 · 璇玑造字 · SIL OFL 1.1</desc>', '<g fill="#252722">']
for char, x, y, width, height in [('长',89,100,145,184), ('安',90,340,149,186),
                                  ('静',90,583,158,190), ('处',93,828,154,182)]:
    glyph = glyphs[font.getBestCmap()[ord(char)]]
    pen = SVGPathPen(glyphs)
    bounds = BoundsPen(glyphs)
    glyph.draw(pen)
    glyph.draw(bounds)
    l, b, r, t = bounds.bounds
    scale = f'scale({width/(r-l):.7f} {-height/(t-b):.7f})'
    center = f'translate({-(l+r)/2:g} {-(t+b)/2:g})'
    out.append(f'<path transform="translate({x} {y}) {scale} {center}" d="{pen.getCommands()}"/>')
out.append('</g></svg>')
(site / 'brand/jingchu.svg').write_text('\n'.join(out))
text = (site / "jingchu.html").read_text() + (site / "jingchu.js").read_text()
missing = {c for c in text if '一' <= c <= '鿿' and ord(c) not in font.getBestCmap()}
sub = subset.Subsetter()
sub.populate(text=text)
sub.subset(font)
font.flavor = 'woff'
font.save(site / 'jingchu.woff')
# 鄩 in Liu Xun's name is absent from this edition of Zhuque.
rare = TTFont(fonts / 'wenRegular.ttf')
extra = subset.Subsetter()
assert missing == {'鄩'}, 'Check fallback in jingchu.css and Youbu subset'
extra.populate(text=''.join(missing))
extra.subset(rare)
rare.flavor = 'woff'
rare.save(site / 'you-bu.woff')
