from check_preview import *
urls=[]
page.route('**/*adsbygoogle.js*',lambda route:(urls.append(route.request.url),route.abort()))
for query in ['', '?ads=production','?ads=test&ads=off','?bubble&ads=test','?ads=off','?ads=test&mock=1']:
 page.goto('http://127.0.0.1:5196/life-reboot/'+query)
 page.wait_for_timeout(200)
assert not urls,urls
messages=[]
page.on('dialog',lambda d:(messages.append(d.message),d.accept()))
page.goto('http://127.0.0.1:5196/life-reboot/?ads=test');page.wait_for_function('!!window.GameAds')
page.get_by_text('开启新的人生').first.click();page.wait_for_timeout(350)
page.get_by_text('Google 测试广告').click()
assert len(urls)==1 and messages and not errors,(urls,messages,errors)
assert page.get_by_text('Google 测试广告').is_visible()
page.locator('.tile').first.click();page.wait_for_timeout(350)
assert not page.get_by_text('Google 测试广告').count()
print('Off, blocked, free play OK')
