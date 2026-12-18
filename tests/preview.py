"""Check the atlas and the reading sample in a disposable browser profile."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread
from urllib.parse import unquote, urlsplit

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]


class StaticSite(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def check_reader(page, url):
    for width, height in [(1440, 900), (390, 844), (320, 568), (812, 375), (768, 1024)]:
        page.set_viewport_size(dict(width=width, height=height))
        page.goto(url)
        page.evaluate('document.fonts.ready')
        assert page.locator('#cover nav a').count() == 4
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.locator('#pause').click()
        page.locator('#still[open] button').click()
        assert not page.locator('#still').is_visible()
        for key in ['si', 'qujiang', 'beilin', 'weiyang']:
            page.locator(f'nav a[href="#{key}"]').click()
            chapter = page.locator('#' + key)
            chapter.wait_for(state='visible')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            chapter.locator('summary').click()
            assert chapter.locator('details a').count() >= 2
            chapter.locator('[data-pause]').click()
            page.locator(f'#still[open][data-kind="{key}"]').wait_for()
            page.keyboard.press("Escape")
            page.locator('.back').click()
            page.locator('#cover').wait_for()
    print('Reader: four chapters, citations, pause and return, five viewport sizes')
    page.goto(url+'#si')
    page.locator('.turn a').click()
    page.wait_for_selector('#pins .temple-target')
    assert page.locator('.temple-target').count() == 18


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
    page.goto(url+'#schools/compare')
    page.locator('#reader[open]').wait_for()
    assert '唯识' in page.locator('#reader').inner_text()
    print('Atlas: 50 images indexed, 18 stamps, PNG scroll, visitor isolation, school comparison')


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
        check_reader(page, base+'jingchu.html')
        check_visits(page, base+'index.html')
        cover = root / '长安静处.html'
        if cover.exists():
            # Only these two documents are available. Reject accidental asset requests.
            documents = {'/长安静处.html': cover, '/长安寺念.html': root / '长安寺念.html'}
            def archive(route):
                path = unquote(urlsplit(route.request.url).path)
                if path not in documents:
                    errors.append('Missing from archive: ' + path)
                    route.abort()
                    return
                route.fulfill(path=documents[path], content_type='text/html; charset=utf-8')
            page.route('**/*', archive)
            page.context.set_offline(True)
            page.goto(base+'长安静处.html#si')
            page.locator('.turn a').click()
            page.wait_for_selector('#pins .temple-target')
            assert page.locator('.temple-target').count() == 18
            print('Offline cover and temple atlas load together')
        browser.close()
        server.shutdown()
        assert not errors, errors[:5]
