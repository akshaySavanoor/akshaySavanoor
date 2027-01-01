"""Copy only the reviewed static website, excluding profile-only artwork."""
from pathlib import Path
import hashlib,shutil
out=Path('dist')
out.mkdir()
for entry in Path('pages.sha256').read_text().splitlines():
    checksum,name=entry.split()
    rel=Path(name)
    if rel.is_absolute() or '..' in rel.parts: raise ValueError(name)
    src=Path('site')/rel
    if src.is_symlink() or hashlib.sha256(src.read_bytes()).hexdigest()!=checksum:
        raise ValueError(name)
    (out/rel).parent.mkdir(exist_ok=True,parents=True)
    shutil.copyfile(src,out/rel)
