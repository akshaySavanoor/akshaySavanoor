"""Build a reviewed static atlas. Fetch only public repository metadata."""
from pathlib import Path
import os,json,re,shutil,sys,urllib.request
root=Path('site')
world=json.loads((root/'world.json').read_text())
assert world['repositories']==['flutter_flexi','AndroidAutomotive']
for m in world['monuments']:
    assert re.fullmatch(r'https://github.com/akshaySavanoor/akshaySavanoor/pull/[1-9][0-9]*',m['url'])
    assert re.fullmatch(r'[A-Za-z0-9 .-]{1,48}',m['title'])
    assert 30<m['x']<930 and 50<m['y']<510
assert len(world['monuments'])<=12
files={'index.html','world.json','hero.png','terrain.js','app.js','engine.js','style.css'}
assert {p.name for p in root.iterdir()}==files
assert (root/'hero.png').read_bytes().startswith(b'\x89PNG')
assert 'hero.png' in Path('ASSET_LICENSES.md').read_text()
assert all(not (root/f).is_symlink() for f in files)
assert sum((root/f).stat().st_size for f in files)<600000
if '--refresh' in sys.argv:
    rows=[]
    for name in world['repositories']:
        request=urllib.request.Request('https://api.github.com/repos/akshaySavanoor/'+name)
        if os.getenv('ATLAS_READ_TOKEN'):
            request.add_unredirected_header('Authorization','Bearer '+os.environ['ATLAS_READ_TOKEN'])
        with urllib.request.urlopen(request,timeout=10) as response:
            repo=json.load(response)
        assert repo['private'] is False and repo['fork'] is False
        assert repo['html_url']==world['projects'][name]
        rows.append({k:repo[k] for k in ['id','name','language','html_url']})
    Path('candidate.json').write_text(json.dumps(rows,indent=2))
out=Path('dist')
out.mkdir(exist_ok=True)
assert not set(p.name for p in out.iterdir())-files
for f in files:
    shutil.copyfile(root/f,out/f)
print('Static files verified')
