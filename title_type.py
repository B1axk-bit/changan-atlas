"""Build the four outline characters and the small title face for the atlas."""
from pathlib import Path
import re
import sys

from fontTools import subset
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont

SITE = Path(__file__).parent / 'site'
FONTS = Path(sys.argv[1]) if len(sys.argv)>1 else Path('tmp/typetests')


def make_lettering():
    """Reproduce the approved F ‘疏竹’ wordmark using optical ink bounds."""
    font = TTFont(FONTS / 'ZhuqueFangsong-Regular.ttf')
    glyphs = font.getGlyphSet()
    svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 922 208" width="922" height="208" role="img" aria-label="长安寺念">',
           '<title>长安寺念</title>', '<desc>朱雀仿宋 · 璇玑造字 · SIL OFL 1.1</desc>', '<g fill="#24251f">']
    for letter, x, y, w, h in [('长',93,104,145,184), ('安',337,104,149,186),
                                ('寺',584,104,149,192), ('念',828,105,152,182)]:
        glyph = glyphs[font.getBestCmap()[ord(letter)]]
        pen = SVGPathPen(glyphs)
        bounds = BoundsPen(glyphs)
        glyph.draw(pen)
        glyph.draw(bounds)
        l, b, r, t = bounds.bounds
        scale = f'scale({w/(r-l):.7f} {-h/(t-b):.7f})'
        center = f'translate({-(l+r)/2:g} {-(t+b)/2:g})'
        svg.append(f'<path transform="translate({x} {y}) rotate(0) {scale} {center}" d="{pen.getCommands()}"/>')
    svg.append('</g></svg>')
    (SITE / 'brand/lettering.svg').write_text('\n'.join(svg))


def make_title_subset():
    # Include names, chapter and route headings, meditation titles and static copy.
    text = ' 长安寺念 · 中观与唯识 宗派与寺史 古寺名录 古寺影集 主题寻访 同行手记 同听一声钟 择一寺静坐 慢慢收心 十八寺，十八念圆满 二十七寺 三阶教 信行 认恶 普敬 无尽藏 敦煌'
    for source in SITE.glob('*.js'):
        text += ''.join(re.findall(r"""\b(?:name|title)\s*:\s*['"]([^'"]+)['"]""", source.read_text()))
    font = TTFont(FONTS / 'SongMedium.otf')
    part = subset.Subsetter()
    part.populate(text=text)
    part.subset(font)
    # The OFL reserves the original family name. Give this subset its own name.
    family = 'Changan Headings'
    postscript = 'ChanganHeadings'
    table = font['name']
    for record in table.names:
        if record.nameID in (1, 3, 4, 6, 16, 17):
            record.string = {3:'1.0;'+postscript, 6:postscript, 17:'Regular'}.get(record.nameID,family)
    cff = font['CFF '].cff
    cff.fontNames[0] = postscript
    cff.topDictIndex[0].FullName = family
    cff.topDictIndex[0].FamilyName = family
    font.flavor = 'woff'
    font.save(SITE / 'headings.woff')


if __name__ == '__main__':
    make_lettering()
    make_title_subset()
