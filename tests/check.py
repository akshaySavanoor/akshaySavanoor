"""Run after tests/build.py. Check the approved visitor paths without a browser."""
from pathlib import Path
import re
files=[p for p in Path('dist').rglob('*') if p.is_file()]
assert len(files)==14
for p in files:
    if p.suffix in ('.html','.css','.js','.svg'):
        assert not re.search('island|observatory|hero.png|world.json',p.read_text(),re.I)
page=Path('dist/index.html').read_text()
for path in re.findall(r'(?:src|href)="([^"]+)"',page):
    if not path.startswith(('https:', 'mailto:', '#')):
        assert (Path('dist')/path).is_file()
assert 'id="generate"' in page and 'id="map"' in page
