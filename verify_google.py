from check_preview import *
page.on('console',lambda m:print(m.text,flush=True) if 'H5 break' in m.text else None)
page.on('dialog',lambda d:(print(d.message,flush=True),d.accept()))
def load(g):
 page.goto('http://127.0.0.1:5196/'+g+'/?ads=test')
 page.wait_for_function('!!window.GameAds')
 page.wait_for_timeout(600)
def watch():
 page.get_by_text('Google 测试广告').first.click()
 for i in range(40):
  if any('Rewarded ad example' in f.locator('body').inner_text(timeout=2000) for f in page.frames[1:] if f.url=='about:blank'):break
  page.wait_for_timeout(350)
 else:raise Exception('No Google example')
 page.wait_for_timeout(11700)
 page.mouse.click(362,35)
 page.wait_for_timeout(800)
 assert not page.get_by_text('Google 测试广告').first.is_visible(),errors
 assert not errors,errors
 print('reward OK',page.url,flush=True)
def click(t):
 page.locator('button:visible').filter(has_text=t).first.click();page.wait_for_timeout(350)
page.goto("http://127.0.0.1:5196/")
page.evaluate("""localStorage.setItem('bublaxy.pop.1',JSON.stringify({played:true,save:{balls:[{x:300,y:90,r:22,k:0,vx:0,vy:0,age:90,hit:true}],x:300,k:0,next:0,score:8,count:1,danger:119,tick:1,last:-100,chain:0,cool:0,high:0,found:[]}}))""")
load("pop")
click('继续游戏');buttons();watch()
assert page.evaluate("JSON.parse(localStorage['bublaxy.pop.1']).save.revived")
print('pop OK',errors,flush=True)
page.evaluate("""localStorage.setItem('bublaxy:claw:orders:v1',JSON.stringify({active:true,level:0,got:[],left:1}))""")
load('claw')
page.locator('#go').click()
page.wait_for_timeout(5200)
buttons()
if page.locator('#again').is_visible():page.locator('#again').click()
watch()
assert page.evaluate("JSON.parse(localStorage['bublaxy:claw:orders:v1']).left===2")
print('claw OK',errors)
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
