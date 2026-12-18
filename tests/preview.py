"""Check the atlas and the reading sample in a disposable browser profile."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]


class StaticSite(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def close_reader(page):
    page.locator('#reader [data-close]').click()
    page.locator('#reader').wait_for(state='hidden')
    page.wait_for_function('!location.hash')


def check_reader(page, url):
    for width, height in [(1440, 900), (390, 844), (320, 568), (812, 375), (768, 1024)]:
        page.set_viewport_size(dict(width=width, height=height))
        page.goto(url)
        page.evaluate('document.fonts.ready')
        assert page.locator('.pin').count() == 21
        assert page.locator('.temple-target').count() == 18
        assert page.locator('.place-target').count() == 3
        assert page.evaluate("""Array.from(document.querySelectorAll(
            '.pin .art,.pin .scene-art,.pin .plaque,.pin .seal-key,.pin .place-label')).every(el=>{
              const r=el.getBoundingClientRect();
              const target=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
              return target?.closest('button')===el.closest('button')
            })""")
        for i, slug in enumerate(['qujiang','beilin','weiyang'],18):
            page.locator(f'.pin[data-i="{i}"] .scene-art').click()
            assert page.locator('#reader.place-book').is_visible()
            assert page.evaluate("reader.scrollWidth <= reader.clientWidth + 1")
            page.locator('.place-more summary').click()
            assert page.locator('.place-more details a').count() >= 2
            page.locator('[data-pause]').click()
            page.locator(f'#place-still[open][data-kind="{slug}"]').wait_for()
            page.keyboard.press('Escape')
            page.locator('#place-still').wait_for(state='detached')
            close_reader(page)
    print('All 21 illustrations and labels are clickable at five viewport sizes')
    page.goto(url+'jingchu.html#beilin')
    page.wait_for_selector('.place-book[open]')
    assert '西安碑林' in page.locator('#heading').inner_text()
    close_reader(page)
    page.locator('#plus').click()
    pose = page.locator('#world').get_attribute('style')
    page.locator('.pin[data-i="18"] .plaque').click()
    page.locator('[data-place-write]').click()
    page.locator('#place-note').fill('今天的水纹')
    page.locator('[data-place-visit]').click()
    close_reader(page)
    assert pose == page.locator('#world').get_attribute('style')
    page.reload()
    page.locator('#query').click()
    page.locator('#query').fill('杜甫')
    page.locator('.results [data-item="18"]').click()
    page.locator('[data-place-visit]').click()
    page.locator('[data-place-remove]').click()
    close_reader(page)
    page.locator('[data-goto="notes"]').click()
    page.locator('.items [data-open="18"]').click()
    assert page.locator('#place-note').input_value()=='今天的水纹'
    close_reader(page)
    page.locator('[data-goto="list"]').click()
    assert page.locator('.items [data-open]').count()==21
    page.locator('.items [data-open="20"]').click()
    page.locator('#reader [data-return]').click()
    assert page.locator('.items [data-open]').count()==21
    close_reader(page)
    page.locator('[data-goto="routes"]').click()
    page.locator('[data-trail="9"]').click()
    for i,name in enumerate(['未央宫','西安碑林','大慈恩寺','曲江池']):
        page.locator(f'[data-stop="{i}"]').click()
        assert name in page.locator('#heading').inner_text()
    page.locator('.continue[data-trails]').click()
    close_reader(page)
    print('Deep links, search, zoom, notes, removal, mixed itinerary and list navigation passed')



def check_visits(page, url):
    page.goto(url)
    page.wait_for_selector('.temple-target')
    assert page.locator('.pin.visited').count() == 2
    assert page.locator('.visited[data-i="7"],.visited[data-i="8"]').count() == 2
    assert page.evaluate('photos.length') == 50
    page.goto(url+'?book=visitor')
    assert page.locator('.pin.visited').count() == 0
    for i in range(18):
        page.goto(url+f'?book=visitor#temple/{i}/history')
        page.locator('#reader[open] [data-seen]:not(.marked)').click()
        assert page.locator('.pin.visited').count() == i+1
        if i < 17:
            page.locator('#reader [data-close]').click()
            page.locator('#reader').wait_for(state='hidden')
            page.wait_for_function('!location.hash')
    page.locator('#celebrate[open].unrolled').wait_for()
    page.locator('#traveler').fill('清游')
    with page.expect_download() as download:
        page.locator('#keepPaper').click()
    image = download.value.path().read_bytes()
    assert image.startswith(b'\x89PNG') and len(image) > 100000
    page.goto(url)
    assert page.locator('.pin.visited').count() == 2
    page.goto(url+'?book=visitor')
    assert page.locator('.pin.visited').count() == 18
    for n in [18,19,20]:
        page.locator(f'.pin[data-i="{n}"] .plaque').click()
        page.locator('[data-place-visit]').click()
        if n < 20:
            close_reader(page)
    page.locator('#celebrate[open].unrolled').wait_for()
    assert page.locator('#lastStop').inner_text()=='未央宫'
    assert page.locator('#keepPaper').get_attribute('download')=='二十一处纪念长卷.png'
    page.locator('button.close[data-fold]').click()
    close_reader(page)
    page.locator('[data-goto="notes"]').click()
    assert page.locator('[data-scroll-book]').count()==2
    assert page.locator('.stampShelf .inked').count()==21
    close_reader(page)
    page.goto(url+'#schools/compare')
    page.locator('#reader[open]').wait_for()
    assert '唯识' in page.locator('#reader').inner_text()
    print('Atlas: 50 images indexed, 21 stamps, two scrolls, visitor isolation, school comparison')


if __name__ == '__main__':
    handler = partial(StaticSite, directory=str(root / 'site'))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        base = f'http://127.0.0.1:{server.server_port}/'
        browser = pw.chromium.launch(executable_path=which('chromium'))
        errors = []
        page = browser.new_page(reduced_motion='reduce')
        page.set_default_timeout(20000)
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
        check_reader(page,base)
        check_visits(page, base+'index.html')
        archive = root / '西安人文舆图.html'
        if archive.exists():
            def document(route):
                if urlsplit(route.request.url).path != '/standalone':
                    errors.append(route.request.url[:100])
                    route.abort()
                    return
                route.fulfill(path=archive, content_type='text/html; charset=utf-8')
            page.route('**/*', document)
            page.context.set_offline(True)
            page.goto(base+'standalone')
            assert page.locator('.pin').count()==21
            page.locator('.pin[data-i="20"] .plaque').click()
            assert page.locator('.place-front img').evaluate('el=>el.naturalWidth>0')
            close_reader(page)
            page.locator('.pin[data-i="7"] .plaque').click()
            assert page.locator('#heading').inner_text()=='香积寺'
            print('Single-file map works offline')
        browser.close()
        server.shutdown()
        assert not errors, errors[:5]
