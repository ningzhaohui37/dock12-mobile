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

# Default entry is a dedicated city-only mobile renderer. Keep the full
# PC-class release available at full.html. All source data is verified first.
import base64
import gzip
import re

payload = "".join(Path(f"lite-payload/part-{i}.b64").read_text() for i in range(4))
assert hashlib.sha256(payload.encode()).hexdigest() == "a341dba2961f68ef751b1145338590abd1e98a7f373dd6b27870b03ec50206f4"
lite = gzip.decompress(base64.b64decode(payload, validate=True)).decode()
full_js = (out / "mobile.js").read_text()
human = re.search(r'window\.dockHuman="([^"]+)"', full_js).group(1)
hdr = re.search(r'window\.stationHDR="([^"]+)"', full_js).group(1)
lite = lite.replace("__DOCKLITE_HUMAN__", human).replace("__DOCKLITE_HDR__", hdr)
for match in re.finditer(r"[A-Za-z0-9+/=]+", full_js):
    if match.end() - match.start() == 4109472 and hashlib.sha256(match.group().encode()).hexdigest() == "e69ad232312d0e5ac3ef59e606dc4cf30c0a162c6097613328b981ed7195a4f6":
        lite = lite.replace("__DOCKLITE_PAYLOAD_0__", match.group())
        break
assert "__DOCKLITE_" not in lite
lite_bytes = lite.encode()
assert hashlib.sha256(lite_bytes).hexdigest() == "d11781b19f33ff9a05a3e18e6bdf50c5018750877bcb931e6da2ee4a9657e0ac"
lite_index = Path("lite-index.html").read_bytes()
assert hashlib.sha256(lite_index).hexdigest() == "e23b47ebff8a4e3b66df91d8a70b26730e28b7efe3c315fd2e3a8a6310ea883a"
(out / "full.html").write_bytes((out / "index.html").read_bytes())
(out / "index.html").write_bytes(lite_index)
(out / "lite.js").write_bytes(lite_bytes)
print("Mobile Lite and Full entries verified; lightweight city is the default.")


# Verified complete high-quality mobile release, independently hosted under
# complete/. Keep previous Lite and full.html intact for rollback.
complete = json.loads(Path("complete-manifest.json").read_text())
origins = complete["sources"]
assert origins == [
    "https://dock12-complete-20261227.looseladle65.chatgpt.site/",
    "https://dock12-complete-assets-20261227.looseladle65.chatgpt.site/",
]
assert len(complete["files"]) == 311
complete_out = out / "complete"

def download_complete(entry):
    path = Path(entry["path"])
    assert not path.is_absolute() and ".." not in path.parts
    target = complete_out / path
    target.parent.mkdir(parents=True, exist_ok=True)
    if path.as_posix() == "index.html":
        data = base64.b64decode(complete["index_b64"], validate=True)
    else:
        url = origins[entry["origin"]] + quote(path.as_posix(), safe="/")
        import time
        for attempt in range(3):
            try:
                with urlopen(url, timeout=90) as response:
                    data = response.read(entry["size"] + 1)
                if len(data) != entry["size"] or hashlib.sha256(data).hexdigest() != entry["sha256"]:
                    raise RuntimeError(f"Complete release hash mismatch: {path}")
                break
            except Exception:
                if attempt == 2:
                    raise
                time.sleep(2 ** attempt)
    assert len(data) == entry["size"] and hashlib.sha256(data).hexdigest() == entry["sha256"], path
    target.write_bytes(data)
    return len(data)

with ThreadPoolExecutor(max_workers=6) as executor:
    complete_size = sum(executor.map(download_complete, complete["files"]))
assert complete_size == 365644055
print(f"Verified complete mobile release: {len(complete['files'])} files, {complete_size} bytes, path complete/")


# Independent inspection repair candidate. Reuse the bytes already verified in
# complete/ where unchanged; fetch only the new static files from the patch origin.
v2 = json.loads(Path("complete-v2-manifest.json").read_text())
assert v2["source"] == "https://dock12-inspection-patch-20261227.looseladle65.chatgpt.site/"
assert len(v2["files"]) == 311
v2_out = out / "complete-v2"

def download_v2(entry):
    path = Path(entry["path"])
    assert not path.is_absolute() and ".." not in path.parts
    target = v2_out / path
    target.parent.mkdir(parents=True, exist_ok=True)
    if path.as_posix() == "index.html":
        data = base64.b64decode(v2["index_b64"], validate=True)
    elif entry.get("reuse"):
        old_path = Path(entry["reuse"])
        assert not old_path.is_absolute() and ".." not in old_path.parts
        data = (complete_out / old_path).read_bytes()
    else:
        import time
        url = v2["source"] + quote(path.as_posix(), safe="/")
        for attempt in range(3):
            try:
                with urlopen(url, timeout=90) as response:
                    data = response.read(entry["size"] + 1)
                assert len(data) == entry["size"] and hashlib.sha256(data).hexdigest() == entry["sha256"], path
                break
            except Exception:
                if attempt == 2:
                    raise
                time.sleep(2 ** attempt)
    assert len(data) == entry["size"] and hashlib.sha256(data).hexdigest() == entry["sha256"], path
    target.write_bytes(data)
    return len(data)

with ThreadPoolExecutor(max_workers=6) as executor:
    v2_size = sum(executor.map(download_v2, v2["files"]))
assert v2_size == 365682339
total_bytes = sum(p.stat().st_size for p in out.rglob("*") if p.is_file())
assert total_bytes < 1024**3, total_bytes
print(f"Verified inspection candidate: {len(v2['files'])} files, {v2_size} bytes; path complete-v2/. All versions total {total_bytes} bytes.")


# Third edition. Keep the earlier routes immutable. The offline build contains
# 311 files. Publish only the shell and JS here, sharing V2's direct media references
# by URL to stay under the Pages limit. No client-side patching.
import zipfile

patch = Path("complete-v3-patch.zip")
sha256 = lambda data: hashlib.sha256(data).hexdigest()
assert sha256(patch.read_bytes()) == "d2d015eee9e4048bd844d57b75484fb1a9b6f49df94e048db71fdfa17fd5d982"
v3_out = out / "complete-v3"
v3_out.mkdir()
web_sums = []
media = set()
linked = set()
with zipfile.ZipFile(patch) as z:
    manifest_bytes = z.read("SHA256SUMS.txt")
    assert sha256(manifest_bytes) == "2dcc93a5a17b07b459c7526d1689aa4f9ec38f22d8e65c96811c691e179392bf"
    expected = {line[66:]: line[:64] for line in manifest_bytes.decode().splitlines()}
    payload = z.read("assets.json")
    assert len(expected) == 310 and expected.pop("assets.json") == sha256(payload)
    v3 = json.loads(payload)
    assert len(v3["assets"]) == 309 and v3["entry"] == "game-Q2RMEGTC.js"
    for item in v3["assets"]:
        key = item["path"]
        path = Path(key)
        assert not path.is_absolute() and ".." not in path.parts and key == path.as_posix()
        data = z.read(key) if key in z.namelist() else (v2_out / key).read_bytes()
        assert expected.pop(key) == item["sha256"] == sha256(data) and len(data) == item["bytes"], key
        if key.startswith("media/"):
            assert key not in z.namelist()
            media.add(key)
            item["path"] = "../complete-v2/" + key
        else:
            if key.startswith("app/") and key.endswith(".js"):
                refs = re.findall(rb'"\./(media/[^"]+)"', data)
                assert data.count(b"./media/") == len(refs)
                linked.update(r.decode() for r in refs)
                data = data.replace(b'"./media/', b'"../complete-v2/media/')
            target = v3_out / path
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)
            item.update(bytes=len(data), sha256=sha256(data))
        web_sums.append(item["sha256"] + "  " + item["path"])
# The embedded hangar catalog has 11 geometry chunks and 12 cockpit
# displays. Its nested relative URLs must resolve under the new root.
nested = media - linked
assert not expected and len(media) == 291 and linked <= media
assert len(nested) == 23 and all(k.startswith(("media/dock-", "media/mfd-")) for k in nested)
(v3_out / "media").mkdir()
for i, item in enumerate(v3["assets"]):
    key = item["path"].removeprefix("../complete-v2/")
    if key in nested:
        item["path"] = key
        (v3_out / key).write_bytes((v2_out / key).read_bytes())
        web_sums[i] = item["sha256"] + "  " + key
v3["total"] = sum(item["bytes"] for item in v3["assets"])
web_doc = (json.dumps(v3, ensure_ascii=False, indent=1) + "\n").encode()
(v3_out / "assets.json").write_bytes(web_doc)
web_sums.append(sha256(web_doc) + "  assets.json")
(v3_out / "SHA256SUMS.txt").write_text("\n".join(web_sums) + "\n")
total_bytes = sum(p.stat().st_size for p in out.rglob("*") if p.is_file())
assert total_bytes < 1024**3, total_bytes
print(f"Verified complete-v3/ with {len(linked)} shared resources and {len(web_sums) + 1} files. Total site size {total_bytes}.")




# Komorebi: a new, independent HTML entry beside complete-v3, sharing only
# verified immutable media. Leave every earlier entry and resource untouched.
import io
from pathlib import PurePosixPath

kom_bytes = b"".join(base64.b64decode(Path(f"komorebi-patch/part-{i:02}.b64").read_text(), validate=True) for i in range(12))
assert len(kom_bytes) == 6195565
assert sha256(kom_bytes) == "31698cef3ceeb0470dc4fd0327546b806c83f60c2e75858a3c350a742c9171f0"
kom_root = out / "complete-v3"
kom_app = kom_root / "komorebi-app"
assert not (kom_root / "komorebi.html").exists() and not kom_app.exists()
kom_app.mkdir()
with zipfile.ZipFile(io.BytesIO(kom_bytes)) as z:
    original_manifest = z.read("assets.json")
    kom = json.loads(original_manifest)
    expected = {ln[66:]: ln[:64] for ln in z.read("SHA256SUMS.txt").decode().splitlines()}
    assert len(expected) == 324 and expected.pop("assets.json") == sha256(original_manifest)
    assert len(kom["assets"]) == 323 and kom["entry"] == "game-44HXUCVI.js"
    paths = {item["path"] for item in kom["assets"]}
    kom_media = {key for key in paths if key.startswith("media/")}
    new_media = {key for key in kom_media if key in z.namelist()}
    assert len(kom_media) == 292 and new_media == {"media/food-c996cdabcc4e82c104.png", "media/map-lots-a5118e70f450ff.bin"}
    refs = set()
    for item in kom["assets"]:
        key = item["path"]
        p = PurePosixPath(key)
        assert not p.is_absolute() and ".." not in p.parts and key == p.as_posix()
        data = z.read(key) if key in z.namelist() else (v2_out / key).read_bytes()
        assert len(data) == item["bytes"] and sha256(data) == expected.pop(key) == item["sha256"], key
        if key.startswith("app/") and key.endswith(".js"):
            found = re.findall(rb'"\./(media/[^"]+)"', data)
            assert len(found) == data.count(b"./media/"), key
            refs.update(ref.decode() for ref in found)
    assert not expected and len(refs) == 269 and refs <= kom_media
    nested = kom_media - refs
    assert len(nested) == 23 and not nested.intersection(new_media)
    for key in nested:
        assert sha256((kom_root / key).read_bytes()) == sha256((v2_out / key).read_bytes()), key
    kom_sums = []
    for item in kom["assets"]:
        key = item["path"]
        if key in kom_media:
            if key in new_media:
                dest = kom_root / key
                assert not dest.exists(), key
                dest.parent.mkdir(exist_ok=True)
                dest.write_bytes(z.read(key))
            elif key not in nested:
                item["path"] = "../complete-v2/" + key
        else:
            data = z.read(key)
            if key.startswith("app/"):
                def share_media(match):
                    ref = match.group(1).decode()
                    return match.group(0) if ref in new_media else b'"../complete-v2/' + match.group(1) + b'"'
                if key.endswith(".js"):
                    data = re.sub(rb'"\./(media/[^"]+)"', share_media, data)
                    data = data.replace(b'"./app/', b'"./komorebi-app/')
                dest_key = "komorebi-app/" + key.removeprefix("app/")
            elif key == "index.html":
                assert data.count(b'./app/') == 1
                data = data.replace(b'./app/', b'./komorebi-app/')
                dest_key = "komorebi.html"
            else:
                dest_key = "komorebi-" + key
            dest = kom_root / dest_key
            assert not dest.exists(), dest
            dest.parent.mkdir(exist_ok=True, parents=True)
            dest.write_bytes(data)
            item.update(path=dest_key, bytes=len(data), sha256=sha256(data))
        kom_sums.append(item["sha256"] + "  " + item["path"])
    # Verify every actual URL's referenced bytes in the deployed tree.
    for item in kom["assets"]:
        f = kom_root / item["path"]
        assert f.is_file() and f.stat().st_size == item["bytes"] and sha256(f.read_bytes()) == item["sha256"], item["path"]
    kom["total"] = sum(i["bytes"] for i in kom["assets"])
    kom_doc = (json.dumps(kom, ensure_ascii=False, indent=1) + "\n").encode()
    (kom_root / "komorebi-assets.json").write_bytes(kom_doc)
    kom_sums.append(sha256(kom_doc) + "  komorebi-assets.json")
    (kom_root / "komorebi-SHA256SUMS.txt").write_text("\n".join(kom_sums) + "\n")
total_bytes = sum(p.stat().st_size for p in out.rglob("*") if p.is_file())
assert total_bytes < 1024**3, total_bytes
print(f"Verified Komorebi: {len(kom['assets'])} assets; {total_bytes} total bytes. Play complete-v3/komorebi.html; original versions unchanged.")

# Additional immutable, uncompressed editions. Reuse Komorebi's signed-off
# source bytes and already verified media paths. Only app URLs are relocated.
def publish_sibling(name, source_hash):
    assert re.fullmatch(r"[a-z][a-z0-9-]{1,31}", name)
    patch_root = Path("editions") / name
    payload = (patch_root / "assets.json").read_bytes()
    doc = json.loads(payload)
    items = doc["assets"]
    assert len(items) == doc["files"] == len({x["path"] for x in items})
    original = [x["sha256"] + "  " + x["path"] for x in items]
    original.append(sha256(payload) + "  assets.json")
    assert sha256(("\n".join(original) + "\n").encode()) == source_hash
    assert re.fullmatch(r"game-[A-Z0-9]+\.js", doc["entry"])
    root = out / "complete-v3"
    app = name + "-app"
    assert not (root / app).exists()
    shared = {x["path"].removeprefix("../complete-v2/"): x["path"]
              for x in kom["assets"] if x["path"].startswith(("media/", "../complete-v2/media/"))}
    assert {x["path"] for x in items if x["path"].startswith("media/")} == set(shared)
    used = {"assets.json"}
    linked = set()
    def reference(match):
        key = match.group(1).decode()
        linked.add(key)
        path = shared[key]
        return ('"' + (path if path.startswith("../") else "./" + path) + '"').encode()

    def add(key, data):
        dest = root / key
        dest.parent.mkdir(parents=True, exist_ok=True)
        with dest.open("xb") as stream:
            stream.write(data)

    with zipfile.ZipFile(io.BytesIO(kom_bytes)) as raw:
        for item in items:
            key = item["path"]
            if key in shared:
                item["path"] = shared[key]
                continue
            assert key in ("index.html", "licenses.txt") or re.fullmatch(r"app/(game|part)-[A-Z0-9]+\.js", key)
            if (patch_root / key).is_file():
                used.add(key)
                data = (patch_root / key).read_bytes()
            else:
                data = raw.read(key)
                if key == "index.html":
                    data = data.replace(kom["entry"].encode(), doc["entry"].encode())
            assert len(data) == item["bytes"] and sha256(data) == item["sha256"], key
            if key.startswith("app/"):
                asset_re = rb'"\./(media/[^"]+)"'
                assert len(re.findall(asset_re, data)) == data.count(b"./media/")
                data = re.sub(asset_re, reference, data)
                # Workers resolve relative to the document, not the module.
                data = data.replace(b'"./app/', ('"./' + app + '/').encode())
                target = app + "/" + key.removeprefix("app/")
            elif key == "index.html":
                assert data.count(b"./app/") == 1
                data = data.replace(b"./app/", ("./" + app + "/").encode())
                target = name + ".html"
            else:
                target = name + "-" + key
            add(target, data)
            item.update(path=target, bytes=len(data), sha256=sha256(data))
    assert used == {p.relative_to(patch_root).as_posix() for p in patch_root.rglob("*") if p.is_file()}
    assert all(shared[k] == k for k in shared.keys() - linked)
    assert (root / app / doc["entry"]).is_file()
    sums = []
    for item in items:
        key = item["path"]
        result = root / key
        assert result.stat().st_size == item["bytes"] and sha256(result.read_bytes()) == item["sha256"], key
        sums.append(item["sha256"] + "  " + key)
    doc["total"] = sum(x["bytes"] for x in items)
    doc["max"] = max(x["bytes"] for x in items)
    web = (json.dumps(doc, ensure_ascii=False, indent=1) + "\n").encode()
    add(name + "-assets.json", web)
    sums.append(sha256(web) + "  " + name + "-assets.json")
    add(name + "-SHA256SUMS.txt", ("\n".join(sums) + "\n").encode())
    size = sum(p.stat().st_size for p in out.rglob("*") if p.is_file())
    assert size < 1024**3, size
    print(f"Verified complete-v3/{name}.html with {len(items)} assets, {len(shared)} shared media. Site size {size} bytes.")

publish_sibling('campus', 'f7f3b94f9af70cea4e1c20c348db26e310bd17371f818510619b5ad435cfaa01')
