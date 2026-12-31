import base64,json,os,statistics
from pathlib import Path
from playwright.sync_api import sync_playwright
import markdown,jsonschema
w=json.loads(Path('site/world.json').read_text())
jsonschema.validate(w,json.loads(Path('tests/schema.json').read_text()))
assert [(s['x'],s['y']) for s in w['sites']]==[(480,318),(175,332),(786,310),(305,450),(658,442)]
assert w['repositories']==['flutter_flexi','AndroidAutomotive']
assert all(len(h)==40 for v,h in w['epochs'])
assert all('https://github.com/akshaySavanoor/' in m['url'] and '/pull/' in m['url'] for m in w['monuments'])
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',args=['--no-sandbox'])
 errors=[]
 for width,height,label in [(1440,1040,'desktop'),(390,844,'mobile')]:
  t=b.new_page(viewport=dict(width=width,height=height))
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.goto('http://127.0.0.1:8231/')
  t.wait_for_selector('.pin',timeout=5000)
  def png():return t.evaluate('scene.toDataURL()')
  initial=png()
  if label=='desktop':
   Path('site/hero.png').write_bytes(base64.b64decode(initial.split(',')[1]))
  assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert t.evaluate('Array.from(document.querySelectorAll("button,a")).every(e=>e.innerText||e.ariaLabel)')
  t.screenshot(path='previews/'+label+'.png',full_page=True)
  t.locator('header a').first.focus()
  t.keyboard.press('Tab')
  assert t.evaluate('document.activeElement.innerText')=='Creator'
  t.locator('#stops button').nth(1).focus()
  t.keyboard.press('Enter')
  def click(s):t.get_by_role('button',name=s,exact=True).click(timeout=3000)
  click('Deep 1.3.0')
  assert png()!=initial
  click('Upper 1.3.2')
  assert png()==initial
  click('Try a synthetic resize');click('Switch layout')
  assert not t.input_value('#draft')
  t.fill('#draft','test');t.check('#keep');click('Switch layout')
  assert t.input_value('#draft')=='test'
  click('4 Memory Cavern');click('Detach listener')
  assert 'Fault' in t.inner_text('#trace')
  click('Close stream')
  assert 'Prism' in t.inner_text('#trace') and png()!=initial
  for k,states in [('Memory',[3]),('Signal',[1,3]),('Frames',[3]),('Village',[1,3]),('Locks',[1,2])]:
   assert t.evaluate('[0,1,2,3].filter(i=>simulate("'+k+'",!!(i&1),!!(i&2)).ok)')==states
  click('5 Workshop');click('Vehicle property');click('Repository');click('Lifecycle UI')
  assert 'speed gauge' in t.inner_text('#build')
  click('1 SeedSight');click('Generate your world')
  def mock(r):
   obj={'id':17,'html_url':'https://github.com/example'}
   if '/repos?' in r.request.url:
    obj=[dict(owner={'id':17},private=i==2,fork=i==3,id=i,name='<img>',language='Dart') for i in range(4)]
   r.fulfill(json=obj,headers={'access-control-allow-origin':'*'})
  t.route('https://api.github.com/**',mock)
  t.fill('#login','example');click('Survey');t.wait_for_selector('#mini')
  assert t.locator('#survey img').count()==0
  assert t.evaluate('''async()=>{let w=await collect("example");return w.sites.length===2&&JSON.stringify(w)===JSON.stringify(await collect("example"))}''')
  with t.expect_download() as dl: t.get_by_text('Save JSON').click()
  assert len(json.load(open(dl.value.path()))['sites'])==2
  times=t.evaluate('''Array.from({length:20},()=>{let start=performance.now();redraw();scene.getContext("2d").getImageData(0,0,1,1);return performance.now()-start})''')
  print(label,'median/max ms',statistics.median(times),max(times),'heap',t.evaluate('performance.memory.usedJSHeapSize'))
  assert t.locator('canvas').count()==2
  click('1 SeedSight')
  assert t.locator('canvas').count()==1
  t.close()
 assert not errors,errors
 t=b.new_page()
 t.set_content(markdown.markdown(Path('README.md').read_text(),extensions=['tables','toc']))
 for a in t.locator('[href],[src]').all():
  u=a.get_attribute('href') or a.get_attribute('src')
  if u.startswith('#'):assert t.locator(u).count(),u
  elif ':' not in u:assert Path(u).exists(),u
 assert t.locator('table').count()==1
 print('PASS',b.version)
