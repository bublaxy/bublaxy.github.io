from playwright.sync_api import sync_playwright
p=sync_playwright().start()
browser=p.chromium.launch(channel="chrome",args=['--enable-unsafe-swiftshader'])
page=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
page.set_default_timeout(4500)
errors=[]
page.on("pageerror",lambda e:errors.append(str(e)))
def load(g):
 page.goto('http://127.0.0.1:5196/'+g+'/?ads=test&mock=1')
 page.wait_for_function('!!window.GameAds')
 page.wait_for_timeout(450)
def buttons():
 print(page.locator('button:visible').all_text_contents()[:14],errors,flush=True)
if __name__=='__main__':
 for g in ['life-reboot','dream','forest','luna','claw','pop']:
  load(g);print(g);buttons()
