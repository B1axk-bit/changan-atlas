"""Check the atlas and the reading sample in a disposable browser profile."""
import json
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
        page.goto(url+'?edition=city')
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
        for i, slug in enumerate(['qujiang','beilin','weiyang'],27):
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
    page.locator('.pin[data-i="27"] .plaque').click()
    page.locator('[data-place-write]').click()
    page.locator('#place-note').fill('今天的水纹')
    page.locator('[data-place-visit]').click()
    close_reader(page)
    assert pose == page.locator('#world').get_attribute('style')
    page.reload()
    page.locator('#query').click()
    page.locator('#query').fill('杜甫')
    page.locator('.results [data-item="27"]').click()
    page.locator('[data-place-visit]').click()
    page.locator('[data-place-remove]').click()
    close_reader(page)
    page.locator('[data-goto="notes"]').click()
    page.locator('.items [data-open="27"]').click()
    assert page.locator('#place-note').input_value()=='今天的水纹'
    close_reader(page)
    page.locator('[data-goto="list"]').click()
    assert page.locator('.items [data-open]').count()==21
    page.locator('.items [data-open="29"]').click()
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



def check_wenzhong(page, url):
    page.goto(url)
    assert '闻钟' in page.title()
    assert page.locator('header .lettering').get_attribute('alt') == '闻钟'
    assert page.locator('header [lang="en"]').inner_text() == 'A Distant Bell'
    assert page.locator('.pin').count() == 27
    assert page.locator('.place-target').count() == 0
    assert '已访两座' in page.locator('#poetic-count').inner_text()
    bell = page.locator('#strikeBell')
    assert bell.get_attribute('aria-pressed') == 'false'
    bell.click()
    assert bell.get_attribute('aria-pressed') == 'true'
    page.keyboard.press('Escape')
    assert bell.get_attribute('aria-pressed') == 'false'
    page.locator('#query').click()
    assert page.locator('.results [data-item]').count() == 27
    page.keyboard.press('Escape')
    page.locator('[data-goto="list"]').click()
    assert page.locator('.items [data-open]').count() == 27
    close_reader(page)
    page.locator('[data-goto="routes"]').click()
    assert '闻钟' in page.locator('[data-trail="0"]').inner_text()
    close_reader(page)
    page.goto(url+'#wenzhong')
    page.locator('.routeBook[open]').wait_for()
    for i, name in enumerate(['香积寺','荐福寺','卧龙寺']):
        page.locator(f'[data-stop="{i}"]').click()
        assert name == page.locator('#heading').inner_text()
    close_reader(page)
    page.locator('[data-goto="notes"]').click()
    assert page.locator('.stampShelf button').count() == 27
    # Confirm that a journal entry written in the older edition still exports.
    page.locator('.portable summary').click()
    with page.expect_download() as backup:
        page.locator('[data-backup]').click()
    assert backup.value.suggested_filename == '闻钟·印册与手记.json'
    assert json.loads(backup.value.path().read_text())['journal'] == [
        {'name':'曲江池', 'note':'今天的水纹'}]
    close_reader(page)
    print('Wenzhong, chime, three stops and cross-edition backup passed')


def check_expansion(page, url):
    # Old city records migrate once. A new stamp with the old number stays distinct.
    test = page.context.browser.new_page(reduced_motion='reduce')
    test.goto(url)
    test.evaluate("""localStorage.setItem('changan:visitor1',JSON.stringify({
        seen:[7,18,19],notes:{19:'碑林'},days:{19:'2024.02.29'}}))""")
    test.goto(url+'?book=visitor#temple/19/history')
    test.locator('[data-seen]').click()
    test.reload()
    assert test.evaluate('[state.seen,state.notes[28],state.days[28],state.notes[19]]') == [
        [7,27,28,19], '碑林','2024.02.29', None]
    test.close()
    page.goto(url)
    for width, height in [(1440,900), (320,568), (812,375), (768,1024), (390,844)]:
        page.set_viewport_size(dict(width=width,height=height))
        page.mouse.move(1,1)
        page.evaluate('document.fonts.ready')
        assert page.evaluate("""Array.from(document.querySelectorAll(
            '.pin .art,.pin .plaque,.pin .seal-key')).every(el=>{
              const r=el.getBoundingClientRect();
              const target=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
              return target?.closest('button')===el.closest('button')
            })"""), width
    for n in (2,3,4):
        page.locator('[data-goto="routes"]').click()
        page.locator(f'[data-trail="{n}"]').click()
        for j in range(3):
            page.locator(f'[data-stop="{j}"]').click()
            assert page.locator('#heading').inner_text() == page.evaluate(f'temples[routes[{n}].stops[{j}][0]].name')
            assert page.locator('.tabs .active').inner_text() == page.evaluate(f'routes[{n}].stops[{j}][3]')
        close_reader(page)
    page.locator('[data-goto="list"]').click()
    page.locator('[data-filter="新收九寺"]').click()
    assert page.locator('.items [data-open]').count() == 9
    close_reader(page)
    print('Local images, source images, routes, schools, historical themes:',
          page.evaluate('[photos.length, references.filter(p=>p.i>=18).length, routes.length, traditions.length, templeTopics.length]'))
    for i in range(18,27):
        page.locator(f'.pin[data-i="{i}"] .plaque').click()
        assert page.locator('#heading').inner_text() == page.evaluate(f'temples[{i}].name')
        assert page.locator('.reel [data-frame]').count() >= 2
        assert page.locator('article .years dt').count() >= 2
        assert page.locator('article .sources a').count() >= 1
        page.locator('.temple-sit').click()
        assert page.locator('#z-title').inner_text()==page.evaluate(f'practices[{i}].title')
        page.locator('#sit .z-leave').click()
        page.locator('.seePhoto').click()
        page.wait_for_function("document.querySelector('.scene .enlarge img')?.naturalWidth > 0")
        page.locator('.enlarge').click()
        page.locator('#viewer [data-dismiss]').click()
        for k in (5,1,2,3,4):
            page.locator(f'#reader [data-tab="{k}"]').click()
            text = page.locator('#reader article').inner_text()
            assert text and 'undefined' not in text and 'null' not in text, (i,k,text)
        close_reader(page)
    page.locator('.pin[data-i="19"] .seal-key').click()
    page.wait_for_selector('.sj-reading[open]')
    page.locator('[data-locate="sanjie"]').click()
    assert page.locator('.pin:not([inert])').count()==1
    page.locator('[data-clear]').click()
    page.goto(url+'#schools/sanjie')
    page.wait_for_selector('.sj-reading[open]')
    assert page.locator('.sj-part').count()==5
    assert page.locator('.sj-sources a').count()>=10
    page.locator('[data-facsimile]').click()
    page.wait_for_function("document.querySelector('#viewer img')?.naturalWidth > 800")
    page.locator('#viewer .fullImage img').click()
    assert page.locator('#viewer .zoomed').count()==1
    page.locator('#viewer [data-dismiss]').click()
    page.locator('[data-sj-go="2"]').click()
    sound=page.locator('.sj-sound [data-sound]')
    assert sound.get_attribute('aria-pressed')=='false'
    sound.click()
    assert sound.get_attribute('aria-pressed')=='true'
    readings=set()
    for k in range(3):
        page.locator(f'[data-sj-scene="{k}"]').click()
        readings.add(page.locator('.sj-thought').inner_text())
    assert len(readings)==3
    sound.click()
    page.locator('[data-sj-go="3"]').click()
    page.locator('.sj-traces summary').first.click()
    page.locator('[data-sj-go="4"]').click()
    page.locator('.sj-sources summary').click()
    page.locator('.sj-leaf .compare-link[data-line="19"]').click()
    assert page.locator('#heading').inner_text()=='百塔寺'
    close_reader(page)
    print('New chapters, city record migration, facsimile, chime, three readings and navigation passed')



def check_visits(page, url):
    page.goto(url)
    page.wait_for_selector('.temple-target')
    assert page.locator('.pin.visited').count() == 2
    assert page.locator('.visited[data-i="7"],.visited[data-i="8"]').count() == 2
    assert page.evaluate('photos.length') >= 73
    page.goto(url+'?book=visitor')
    assert page.locator('.pin.visited').count() == 0
    for i in range(27):
        page.goto(url+f'?book=visitor#temple/{i}/history')
        page.locator('#reader[open] [data-seen]:not(.marked)').click()
        assert page.locator('.pin.visited').count() == i+1
        if i < 26:
            page.locator('#reader [data-close]').click()
            page.locator('#reader').wait_for(state='hidden')
            page.wait_for_function('!location.hash')
    page.locator('#celebrate[open].unrolled').wait_for()
    page.locator('#traveler').fill('清游')
    with page.expect_download() as download:
        page.locator('#keepPaper').click()
    assert download.value.suggested_filename=='闻钟·二十七寺纪念长卷.png'
    image = download.value.path().read_bytes()
    assert image.startswith(b'\x89PNG') and len(image) > 100000
    page.goto(url)
    assert page.locator('.pin.visited').count() == 2
    page.goto(url+'?book=visitor')
    assert page.locator('.pin.visited').count() == 27
    page.goto(url+'?book=visitor&edition=city')
    for n in [27,28,29]:
        page.locator(f'.pin[data-i="{n}"] .plaque').click()
        page.locator('[data-place-visit]').click()
        if n < 29:
            close_reader(page)
    page.locator('#celebrate[open].unrolled').wait_for()
    assert page.locator('#lastStop').inner_text()=='未央宫'
    assert page.locator('#keepPaper').get_attribute('download')=='闻钟·二十一处纪念长卷.png'
    page.locator('button.close[data-fold]').click()
    close_reader(page)
    page.locator('[data-goto="notes"]').click()
    assert page.locator('[data-scroll-book]').count()==2
    assert page.locator('.stampShelf .inked').count()==21
    close_reader(page)
    page.goto(url+'?book=visitor')
    assert '二十七寺 · 圆满' == page.locator('#poetic-count').inner_text()
    page.locator('[data-goto="notes"]').click()
    assert page.locator('[data-scroll-book]').count()==2
    assert page.locator('.stampShelf .inked').count()==27
    close_reader(page)
    page.goto(url+'#schools/compare')
    page.locator('#reader[open]').wait_for()
    assert '唯识' in page.locator('#reader').inner_text()
    print('Atlas: 27 temple stamps, three scrolls, visitor isolation, school comparison')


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
        check_wenzhong(page,base)
        check_expansion(page,base)
        check_visits(page, base+'index.html')
        archive = root / '闻钟.html'
        if archive.exists():
            def document(route):
                if urlsplit(route.request.url).path != '/standalone':
                    errors.append(route.request.url[:100])
                    route.abort()
                    return
                route.fulfill(path=archive, content_type='text/html; charset=utf-8')
            page.route('**/*', document)
            page.context.set_offline(True)
            page.goto(base+'standalone', timeout=120000)
            assert page.locator('.pin').count()==27
            assert page.locator('header .lettering').evaluate('el=>el.naturalWidth>0')
            page.locator('.pin[data-i="7"] .plaque').click()
            assert page.locator('#heading').inner_text()=='香积寺'
            print('Single-file map works offline')
        browser.close()
        server.shutdown()
        assert not errors, errors[:5]
