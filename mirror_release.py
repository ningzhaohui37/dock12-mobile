from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import urlopen
from urllib.parse import quote
import hashlib
import json

manifest = json.loads(Path("release-manifest.json").read_text())
base = "https://dock12-mobile-20261227.looseladle65.chatgpt.site/"
assert manifest["source"] == base
out = Path("dist")

def download(entry):
    path = Path(entry["path"])
    assert not path.is_absolute() and ".." not in path.parts
    target = out / path
    target.parent.mkdir(parents=True, exist_ok=True)
    if path.as_posix() == "index.html":
        data = Path("release-index.html").read_bytes()
        if len(data) != entry["size"] or hashlib.sha256(data).hexdigest() != entry["sha256"]:
            raise RuntimeError("Local entry hash mismatch")
        target.write_bytes(data)
        return len(data)
    url = base + quote(path.as_posix(), safe="/")
    digest = hashlib.sha256()
    n = 0
    with urlopen(url, timeout=60) as response, target.open("wb") as f:
        while chunk := response.read(1024 * 1024):
            n += len(chunk)
            digest.update(chunk)
            f.write(chunk)
    if n != entry["size"] or digest.hexdigest() != entry["sha256"]:
        raise RuntimeError(f"Release hash mismatch: {path}")
    return n

with ThreadPoolExecutor(max_workers=4) as executor:
    size = sum(executor.map(download, manifest["files"]))
print(f"Verified {len(manifest['files'])} files; {size} bytes.")
