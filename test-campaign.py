"""Exercise the consent and campaign boundary against the local static site."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

site='https://bublaxy.github.io'
root=Path('docs').resolve()
links='?utm_source=reddit&utm_medium=social&utm_campaign=launch&private=never_send'
requests=[]
def local(route):
    url=route.request.url
    if not url.startswith(site+'/'):
        requests.append(url)
        return route.fulfill(body='',content_type='application/javascript')
    file=(root/urlsplit(url).path[1:]).resolve()
    if file.is_dir():file=file/'index.html'
    if not file.is_relative_to(root) or not file.is_file():return route.abort()
    route.fulfill(path=file)

def check(page,expected):
    queue=page.evaluate('dataLayer.map(e=>Array.from(e))')
    assert sum(e[:2]==['event','page_view'] for e in queue)==1
    assert 'never_send' not in str(queue)
    cfg=next(e[2] for e in queue if e[0]=='config')
    assert cfg['page_location']==page.url.split('?')[0]
    assert '?' not in cfg['page_referrer']
    keys={k:v for k,v in cfg.items() if k.startswith('campaign_')}
    assert keys==expected,keys

with sync_playwright() as p:
    browser=p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
    expected=dict(campaign_source='reddit',campaign_medium='social',campaign_name='launch')
    for allow_first in [True,False]:
        ctx=browser.new_context()
        ctx.route('**/*',local)
        page=ctx.new_page()
        requests.clear()
        page.goto(site+'/en/'+links)
        assert not requests and not page.evaluate('sessionStorage.getItem("bublaxy:campaign:v1")')
        if allow_first:
            page.get_by_role('button',name='Allow',exact=True).click()
            check(page,expected)
        page.locator('a.start[href="/en/claw/"]').click()
        page.wait_for_url(site+'/en/claw/')
        if not allow_first:
            assert not requests
            page.get_by_role('button',name='Allow',exact=True).click()
        check(page,expected)
        page.reload()
        check(page,expected)
        page.goto(site+'/privacy/?utm_source=google',referer=site+'/en/claw/')
        check(page,expected)
        page.get_by_role('button',name='拒绝',exact=True).click()
        assert not page.evaluate('sessionStorage.getItem("bublaxy:campaign:v1")')
        page.goto(site+'/en/privacy/?utm_source=reddit&utm_source=never_send&utm_campaign=never_send')
        page.get_by_role('button',name='Allow',exact=True).click()
        check(page,{})
        page.goto(site+'/privacy/?utm_source=reddit&utm_medium=never_send&utm_campaign=never_send')
        check(page,dict(campaign_source='reddit'))
        for path in ['/claw/','/en/claw/','/luna/','/en/luna/']:
            page.goto(site+path+'?utm_source=friend&utm_medium=referral&utm_campaign=launch&private=never_send')
            check(page,dict(campaign_source='friend',campaign_medium='referral',campaign_name='launch'))
        ctx.close()
        print('consent before navigation' if allow_first else 'delayed consent','PASS')
    browser.close()
