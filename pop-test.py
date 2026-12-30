"""Run from Home with Python Playwright and Chrome. No external requests."""
import sys,threading
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*a,**kw):super().__init__(*a,directory="docs",**kw)
    def copyfile(self,src,dst):
        try:super().copyfile(src,dst)
        except (BrokenPipeError,ConnectionResetError):pass
    def log_message(self,*a):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
host='http://127.0.0.1:'+str(server.server_port)
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome')
    for prefix in ['/','/en/']:
        en=prefix=='/en/'
        for w in (360,1280):
            p=browser.new_page(viewport=dict(width=w,height=844),has_touch=w==360,reduced_motion='reduce')
            p.set_default_timeout(6500)
            errors=[]
            p.on('pageerror',lambda e:errors.append(str(e)))
            p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(host+'/') else r.abort())
            p.add_init_script("""window.events=[];addEventListener('bublaxy:event',e=>events.push(e.detail.name))
            if(location.pathname.endsWith('/pop/')){
              let clock=performance.now()
              window.requestAnimationFrame=f=>window.nextFrame=f
              window.advance=n=>{while(n--)nextFrame(clock+=80)}
            }""")
            url=host+prefix+'pop/'
            p.goto(url+'?bubble&ads=test')
            assert not p.evaluate("localStorage.length||events.length")
            if '--cards' in sys.argv and w==1280:
                p.set_viewport_size(dict(width=1200,height=630))
                p.evaluate("""title=>{
                 const c=document.querySelector('#field')
                 c.style.left='72%'
                 const h=document.createElement('div')
                 h.style='position:absolute;left:10%;top:28%;text-align:center;font:bold 40px system-ui;letter-spacing:5px;color:#753450'
                 h.innerHTML='BUBLAXY<div style="font:1000 142px/1.1 system-ui;color:#ed5786;text-shadow:0 7px white">Pop</div>'+title
                 document.body.append(h)
                }""",'Bubble Merge' if en else '泡泡大合成')
                p.screenshot(path='docs/social/pop-en.jpg' if en else 'docs/social/pop-zh.jpg',quality=94)
                p.set_viewport_size(dict(width=w,height=844))
            p.goto(host+prefix)
            card=p.locator('article:has(a.start[href$="/pop/"])')
            card.locator('.heart').click()
            p.locator('#favorites').click()
            assert p.locator('article').count()==1
            card.locator('.start').focus()
            p.keyboard.press('Enter')
            p.wait_for_url(url)
            p.wait_for_function("events.includes('game_ready')",polling=50)
            assert not p.evaluate("document.documentElement.scrollWidth>innerWidth")
            p.locator('#sound').click()
            box=p.locator('#field').bounding_box()
            action=p.touchscreen.tap if w==360 else p.mouse.click
            action(box['x']+box['width']*.375,box['y']+170)
            p.evaluate("advance(24)")
            assert p.locator('#score').inner_text()=='40'
            p.reload()
            p.locator('dialog button').first.click()
            assert p.locator('#score').inner_text()=='40'
            assert p.locator('#sound').inner_text()=='🔇'
            # Set up a stable stack above the danger line, then use normal game logic.
            p.evaluate("""()=>{const key='bublaxy.pop.1',data=JSON.parse(localStorage.getItem(key))
             data.save.balls=[0,1,2].map((i)=>({k:10-i,x:300,y:[662,404,180][i],r:[138,120,104][i],vx:0,vy:0,hit:true,age:99}))
             data.save.falling=null;data.save.high=10
             localStorage.setItem(key,JSON.stringify(data));window.onpagehide=null;document.onvisibilitychange=null}""")
            p.reload()
            p.locator('dialog button').first.click()
            p.evaluate('advance(40)')
            assert p.evaluate("events.filter(e=>e==='pop_complete').length")==1
            p.locator('dialog button').first.click()
            action(box['x']+box['width']/2,box['y']+150)
            assert p.evaluate("events.slice(-2).join()")=='pop_replay,pop_start'
            p.locator('#home').click()
            p.wait_for_url(host+prefix)
            assert not errors,errors
            print(prefix,w,'PASS',flush=True)
            p.close()
    p=browser.new_page()
    p.set_default_timeout(6000)
    p.route('https://**/*',lambda r:r.abort())
    p.goto(host+'/pop/?ads=test')
    p.locator('#ad-test').wait_for()
    p.wait_for_function('window.adsbygoogle?.length>0')
    p.evaluate("adsbygoogle[0].onReady()")
    p.locator('#ad-test button').last.click()
    p.evaluate("adsbygoogle.at(-1).beforeAd()")
    assert p.evaluate("document.body.hasAttribute('data-ad-paused') && document.querySelector('#field').inert")
    p.evaluate("adsbygoogle.at(-1).adBreakDone({breakStatus:'noAdPreloaded'})")
    assert not p.evaluate("document.querySelector('#field').inert")
    p.locator('#ad-test button').first.click()
    p.evaluate("const ad=adsbygoogle.at(-1);ad.beforeReward(()=>ad.beforeAd());ad.adViewed();ad.afterAd();ad.adBreakDone({breakStatus:'viewed'})")
    assert p.locator('#ad-test button').count()==1
    p.locator('#field').click()
    assert p.locator('#ad-test button').is_disabled()
    print('Mock SDK: pause, empty inventory, reward and active-round lock PASS')
    p.close()
    browser.close()
server.shutdown()
