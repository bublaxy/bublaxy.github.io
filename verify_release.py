from check_preview import *
from pathlib import Path
from urllib.parse import urlsplit
import sys
host='https://bublaxy.github.io'
root=Path('docs').resolve()
def serve(r):
 f=(root/urlsplit(r.request.url).path.lstrip('/')).resolve()
 if f.is_dir():f=f/'index.html'
 if root in f.parents and f.is_file():return r.fulfill(path=f,content_type='text/javascript' if f.suffix=='.mjs' else None)
 r.abort()
if '--live' not in sys.argv:page.route(host+'/**',serve)
page.set_default_timeout(15000)
scripts=[]
page.on('request',lambda r:scripts.append(r.url) if 'adsbygoogle.js' in r.url else None)
page.on('dialog',lambda d:(print(d.message),d.accept()))
for q in ['','?ads=production','?ads=test&ads=off']:
 page.goto(host+'/life-reboot/'+q,wait_until='domcontentloaded')
 page.wait_for_timeout(500)
 assert not page.evaluate('!!window.GameAds') and not scripts,scripts
for lang in ['','en/']:
 page.goto(host+'/'+lang+'?ads=test',wait_until='domcontentloaded')
 page.wait_for_function("document.querySelectorAll('a.start[href$=\"?ads=test\"]').length===6")
 print(lang,'hall OK',flush=True)
for game in ['pop','forest','luna','dream','claw','life-reboot']:
 page.goto(host+'/'+game+'/?ads=test',wait_until='domcontentloaded')
 page.wait_for_function('!!window.GameAds')
 assert page.locator('script[data-adbreak-test="on"][data-adtest="on"]').count()==1
 print(game,'test OK',flush=True)
assert all('ca-pub-123456789' in u for u in scripts)
page.get_by_text('开启新的人生').first.click()
page.wait_for_timeout(450)
page.get_by_text('Google 测试广告').first.click()
for i in range(50):
 if any('Rewarded ad example' in f.locator('body').inner_text(timeout=2000) for f in page.frames[1:] if f.url=='about:blank'):break
 page.wait_for_timeout(350)
else:raise Exception('No test example')
page.wait_for_timeout(12000)
page.mouse.click(362,35)
page.wait_for_function("JSON.parse(localStorage['life-reboot.v1']).active.adReroll===true")
assert not errors,errors
print('Google example and reroll OK')
