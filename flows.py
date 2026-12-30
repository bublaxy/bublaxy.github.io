from check_preview import *
def click(t):
 page.locator('button:visible').filter(has_text=t).first.click();page.wait_for_timeout(350)
def watch():
 click('模拟看广告');click('跳过，不领取');click('模拟看广告');click('模拟看完并领取')
 assert not page.get_by_text('模拟看广告').count()
for g,t in [('life-reboot','开启新的人生'),('dream','进入档案馆'),('forest','进入森林'),('luna','塔罗')]:
 try:
  load(g);click(t)
  if g=='dream':
   page.locator('textarea').fill('梦见海浪落在云朵上');click('封存梦境');page.wait_for_timeout(2300)
  if g=='forest':
   for i in range(14):
    page.wait_for_timeout(950)
    if page.locator('#poster').count():break
    page.locator('main button:visible').first.click()
   page.wait_for_timeout(800)
  if g=='luna':page.locator('dialog button').filter(has_text='抽一张牌').click();page.wait_for_timeout(2200)
  if g!='life-reboot':buttons()
  watch();print(g,'OK',flush=True)
 except Exception:
  buttons();raise
assert not errors,errors
