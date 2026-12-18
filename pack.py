from pathlib import Path
from base64 import b64encode
d=Path('site')
s=(d/'index.html').read_text()
def data(f):
 kind={'.woff':'font/woff','.png':'image/png','.svg':'image/svg+xml','.jpg':'image/jpeg','.webp':'image/webp'}[f.suffix]
 return 'data:'+kind+';base64,'+b64encode(f.read_bytes()).decode()
for style in ['style.css','books.css','still.css','brand.css','ink.css','sit.css','journey.css','schools.css','handscroll.css','comparison.css']:
 css=(d/style).read_text()
 for f in d.iterdir():
  if f.suffix in ['.woff','.webp'] and 'url('+f.name+')' in css:css=css.replace('url('+f.name+')','url('+data(f)+')')
 s=s.replace('<link rel="stylesheet" href="'+style+'">','<style>'+css+'</style>')
for f in (d/'brand').glob('*.*'):
 src='brand/'+f.name
 if f.name=="bell.png":
  s=s.replace('<link rel="apple-touch-icon" href="'+src+'">','')
 s=s.replace('"'+src+'"','"'+data(f)+'"')
for file in [f.name for f in d.glob('*.js')]:
 script=(d/file).read_text()
 if file=='photos.js':
  for f in (d/'photos').glob('*.*'):script=script.replace('"photos/'+f.name+'"','"'+data(f)+'"')
 s=s.replace('<script src="'+file+'"></script>','<script>'+script+'</script>')
licenses = ['OFL-LongCang.txt', 'OFL-zhuque.txt', 'OFL-wenkai.txt', 'OFL-Song.txt']
s=s.replace('</body>','<template id="licenses">'+'\n\n'.join((d/name).read_text() for name in licenses)+'</template></body>')
Path('长安寺念.html').write_text(s)
(d/'offline.html').write_text(s)

Path('长安寺念访客版.html').write_text(s.replace('<html lang="zh-CN">','<html lang="zh-CN" data-book="visitor">',1))
