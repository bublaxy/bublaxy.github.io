"""Load the actual Google tag in a disposable browser; never forward measurement hits."""
from pathlib import Path
from subprocess import check_output
from urllib.parse import urlsplit, parse_qs
from playwright.sync_api import sync_playwright
import os

site = 'https://bublaxy.github.io'
stream = 'G-C5Y42MLZWE'
def fetch(url):
    return check_output(['curl','-fsSL','--max-time','30',url])

metrics = Path('docs/metrics.js').read_bytes()
if os.getenv('VERIFY_LIVE'):
    assert fetch(site+'/metrics.js?v='+os.environ['VERIFY_LIVE']) == metrics
tag = fetch('https://www.googletagmanager.com/gtag/js?id='+stream)
hits = []

def intercept(route):
    request = route.request
    url = urlsplit(request.url)
    if url.hostname == 'www.googletagmanager.com' and url.path == '/gtag/js':
        return route.fulfill(content_type='application/javascript',body=tag)
    if url.hostname == 'bublaxy.github.io':
        if url.path == '/metrics.js':
            return route.fulfill(content_type='application/javascript',body=metrics)
        root = Path('docs').resolve()
        file = (root/url.path.lstrip('/')).resolve()
        if file.is_dir():
            file = file/'index.html'
        if file.is_relative_to(root) and file.is_file():
            return route.fulfill(path=file)
    if 'collect' in url.path:
        for row in (request.post_data or '').splitlines() or ['']:
            hits.append(parse_qs(url.query+'&'+row))
    return route.fulfill(status=204)

def check(browser, prior):
    hits.clear()
    ctx = browser.new_context(service_workers='block')
    ctx.route('**/*',intercept)
    if prior:
        ctx.add_init_script("localStorage.setItem('bublaxy:analytics','yes')")
    page = ctx.new_page()
    clean = site+'/en/claw/'
    page.goto(clean+'?utm_source=reddit&utm_medium=social&utm_campaign=launch&private=never_send#never_send',
              referer=site+'/?ignored=never_send&utm_source=reddit&utm_medium=social&utm_campaign=launch')
    if not prior:
        assert not hits
        page.get_by_role('button',name='Allow',exact=True).click()
    page.locator('#go').click()
    page.wait_for_function("dataLayer.some(e=>['grab_win','grab_miss'].includes(e[1]))")
    # Let the tag flush batched POSTs while interception remains in place.
    page.wait_for_timeout(6000)
    ctx.close()
    events = [hit.get('en',[''])[0] for hit in hits]
    print('prior' if prior else 'delayed',events,flush=True)
    assert events.count('page_view') == 1 and events.count('grab_start') == 1
    assert events.count('grab_miss') + events.count('grab_win') == 1
    for hit in hits:
        assert 'never_send' not in str(hit)
        for name,value in {'tid':stream,'dl':clean,'cs':'reddit','cm':'social','cn':'launch'}.items():
            assert hit.get(name)==[value],name

with sync_playwright() as p:
    browser = p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
    for prior in (True,False):
        check(browser,prior)
    browser.close()
