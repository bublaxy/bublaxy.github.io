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
    night=slug=='luna'
    art=f'<iframe src="/{slug}/?bubble" title="Game"></iframe>' if slug else '<img src="/cloud-kids.webp">'
    if slug=='pop':art='<img src="/covers/pop.webp" style="border-radius:50%;width:510px;height:510px;top:60px;right:50px">'
    page.goto('https://cards.test/card')
    page.set_content(f"""<!doctype html><meta charset=utf-8>
    <style>
    body{{margin:0;overflow:hidden;color:{'#fff3ce' if night else '#733050'};background:{'#101934' if night else '#ffe3ed'};font:700 30px system-ui}}
    main{{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:start;height:630px;padding-left:72px;background:linear-gradient(100deg,{'#101934 37%,#10193400 64%' if night else '#fff3e7 30%,#fff3e700 68%'})}}
    iframe,img{{position:absolute;right:-85px;top:0;width:805px;height:630px;border:none;object-fit:contain}}
    img{{right:16px;width:620px}}
    b{{letter-spacing:7px;font-size:25px;color:{'#f6c477' if night else '#bb4470'}}}
    h1{{font-size:83px;letter-spacing:-3px;margin:20px 0 10px;line-height:1.18}}
    p{{font-size:30px;font-weight:600;line-height:1.48;margin:12px 0 44px}}
    small{{font-size:21px;opacity:.8;letter-spacing:1px}}
    </style>{art}<main><b>✦ BUBLAXY</b><h1>{title}</h1><p>{description}</p><small>bublaxy.github.io/{slug}</small></main>""")
    if slug and slug!="pop":
        page.frame_locator('iframe').locator('canvas').first.wait_for(state='visible')
        page.wait_for_timeout(2600)
    page.screenshot(path=dest,type='jpeg',quality=88)

with sync_playwright() as p:
    browser=p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':1200,'height':630})
    page.route('**/*',local)
    card('claw','抓抓乐','在线抓娃娃，收集限定公仔<br>布置展柜，一起拍张合影','docs/social/claw-zh.jpg')
    card('claw','Cloud Claw','Catch seven plushies.<br>Decorate your cottage.','docs/social/claw-en.jpg')
    card('luna','命运来信','抽一张塔罗牌<br>在神树下留下心愿','docs/social/luna-zh.jpg')
    card('luna','Luna','Draw a tarot card.<br>Make a wish.','docs/social/luna-en.jpg')
    card('','云朵泡泡','抓娃娃 · 塔罗 · 许愿<br>打开就玩，无需下载','docs/social/home-zh.jpg')
    card('','BUBLAXY','Plushies, tarot and wishes.<br>Play in your browser.','docs/social/home-en.jpg')
    card('pop','泡泡对对碰','瞄准投放，让同款泡泡相撞合成<br>和伙伴一起闯百关','docs/social/pop-zh.jpg')
    browser.close()
