"""Produce a self-contained local review copy, with CSP script hashes."""
from pathlib import Path
import base64,hashlib,sys,json
site=Path('site')
html=(site/'index.html').read_text()
css=(site/'style.css').read_text()
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
def digest(text):
    return "'sha256-"+base64.b64encode(hashlib.sha256(text.encode()).digest()).decode()+"'"
keys=[]
for name in ('terrain','engine','app'):
    js=(site/(name+'.js')).read_text()
    data=json.dumps(json.loads((site/'world.json').read_text())).replace('<','\\u003c')
    js=js.replace("fetch('world.json').then(r=>r.json())","Promise.resolve("+data+")")
    keys.append(digest(js))
    html=html.replace(f'<script src="{name}.js"></script>','<script>'+js+'</script>')
html=html.replace('default-src \'self\';',"default-src 'none'; img-src data:; style-src "+digest(css)+"; script-src "+' '.join(keys)+';')
for name,mime in [('hero.png','image/png'),('world.json','application/json')]:
    uri='data:'+mime+';base64,'+base64.b64encode((site/name).read_bytes()).decode()
    html=html.replace('src="'+name+'"','src="'+uri+'"').replace('href="'+name+'" download','href="'+uri+'" download="'+name+'"')
Path(sys.argv[1]).write_text(html)
