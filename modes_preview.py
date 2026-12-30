from check_preview import *
page.set_viewport_size({'width':1280,'height':850})
requests=[]
page.on('request',lambda r:requests.append(r.url) if 'googlesyndication' in r.url or 'google-analytics' in r.url else None)
for g in ['life-reboot','dream','forest','luna','claw','pop']:
 load('en/'+g)
 assert page.evaluate("GameAds.label().startsWith('Demo ad')")
page.evaluate("GameAds.next()")
page.evaluate("void GameAds.next()")
page.get_by_text('Between rounds').wait_for()
page.get_by_text('Continue',exact=True).click()
page.evaluate("GameAds.next()")
assert not page.evaluate('GameAds.next()')
page.evaluate("sessionStorage.setItem('simulate-no-fill','1')")
page.on('dialog',lambda d:d.accept())
assert not page.evaluate('GameAds.reward()')
for q in ['','?ads=production','?ads=off','?ads=test&ads=off','?bubble&ads=test']:
 page.goto('http://127.0.0.1:5196/pop/'+q)
 page.wait_for_timeout(200)
 assert not page.evaluate('!!window.GameAds')
assert not errors and not requests,(errors,requests)
print('English, interstitial, cooldown, no fill and off modes OK')
