"""Render local game scenes as static 1200 x 630 JPEGs. No external network."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root=Path('docs').resolve()
def local(route):
    u=urlsplit(route.request.url)
    if u.hostname!='cards.test':return route.abort()
    if u.path=='/card':return route.fulfill(content_type='text/html',body='<body></body>')
    path=(root/u.path.lstrip('/')).resolve()
    if path.is_dir():path=path/'index.html'
    if root not in path.parents or not path.is_file():return route.abort()
    route.fulfill(path=path)

def card(slug,title,description,dest):
    night=slug in ('luna','dream','forest')
    art=f'<img src="/covers/{slug}.webp" style="border-radius:50%;width:500px;height:500px;top:65px;right:48px">' if slug else '<img src="/cloud-kids.webp">'
    size=min(84, int(960/len(title))) if title.isascii() else 82
    page.goto('https://cards.test/card')
    page.set_content(f"""<!doctype html><meta charset=utf-8>
    <style>
    body{{margin:0;overflow:hidden;color:{'#fff3ce' if night else '#733050'};background:{'#101934' if night else '#ffe3ed'};font:700 30px system-ui}}
    main{{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:start;height:630px;padding-left:72px;background:linear-gradient(100deg,{'#101934 37%,#10193400 64%' if night else '#fff3e7 30%,#fff3e700 68%'})}}
    iframe,img{{position:absolute;right:-85px;top:0;width:805px;height:630px;border:none;object-fit:contain}}
    img{{right:16px;width:620px}}
    b{{letter-spacing:7px;font-size:25px;color:{'#f6c477' if night else '#bb4470'}}}
    h1{{font-size:{size}px;letter-spacing:-1px;margin:20px 0 10px;line-height:1.18}}
    p{{max-width:550px;text-wrap:balance;font-size:30px;font-weight:600;line-height:1.48;margin:12px 0 44px}}
    small{{font-size:21px;opacity:.8;letter-spacing:1px}}
    </style>{art}<main><b>✦ BUBLAXY</b><h1>{title}</h1><p>{description}</p><small>bublaxy.github.io/{slug}</small></main>""")
    page.locator("img").evaluate("img => img.decode()")
    page.screenshot(path=dest,type='jpeg',quality=88)

with sync_playwright() as p:
    browser=p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':1200,'height':630})
    page.route('**/*',local)
    card('','泡泡奇幻乐园','选个泡泡，探索下一站。','docs/social/home-zh.jpg')
    card('','Bubble Wonderland','Pick a bubble. Where to next?','docs/social/home-en.jpg')
    for lang, prefix in [('zh',''),('en','en/')]:
        page.goto('https://cards.test/card')
        html = (root / prefix / 'index.html').read_text()
        page.set_content('<main id="library">' + html.split('<main id="library"',1)[1].split('>',1)[1].split('</main>',1)[0] + '</main>')
        entries = page.locator('#library article').evaluate_all("""cards => cards.map(el => [
          el.querySelector('.start').pathname.split('/').filter(Boolean).pop(),
          el.querySelector('h2').textContent, el.querySelector('p').textContent])""")
        for slug,title,desc in entries:
            dest=f'docs/spark/{lang}.jpg' if slug=='spark' else f'docs/social/{slug}-{lang}.jpg'
            card(slug,title,desc,dest)
    browser.close()
