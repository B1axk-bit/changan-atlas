"""Embed local art, styles, scripts and font licenses in two standalone maps."""
from pathlib import Path
from base64 import b64encode
import re

root = Path(__file__).resolve().parent
site = root / 'site'
mime_types = {
    '.woff': 'font/woff', '.png': 'image/png', '.svg': 'image/svg+xml',
    '.jpg': 'image/jpeg', '.webp': 'image/webp',
}


def data_url(path):
    asset = site / path
    encoded = b64encode(asset.read_bytes()).decode('ascii')
    return 'data:' + mime_types[asset.suffix] + ';base64,' + encoded


def inline_css(match):
    style = (site / match[1]).read_text()
    css = re.sub(r'url\(([\w./-]+\.(?:woff|webp|svg|png|jpg))\)',
                 lambda ref: 'url(' + data_url(ref[1]) + ')', style)
    return '<style>' + css + '</style>'


def inline_script(match):
    return '<script>' + (site / match[1]).read_text() + '</script>'


page = (site / 'index.html').read_text()
page = re.sub(r'<link rel="stylesheet" href="([^"]+.css)">', inline_css, page)
page = re.sub(r'<script src="([^"]+.js)"></script>', inline_script, page)
page = re.sub(r'"((?:brand|photos)/[^"]+)"',
              lambda match: '"' + data_url(match[1]) + '"', page)
licenses = '\n\n'.join(p.read_text() for p in sorted(site.glob('OFL-*.txt')))
page = page.replace('</body>', '<template id="licenses">' + licenses + '</template></body>')
(root / '西安人文舆图.html').write_text(page)
(site / 'offline.html').write_text(page)
visitor = page.replace('<html lang="zh-CN">', '<html lang="zh-CN" data-book="visitor">', 1)
(root / '西安人文舆图访客版.html').write_text(visitor)
