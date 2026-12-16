"""Content-addressed student assets. Prototype; does not change live routing."""
from pathlib import Path
import hashlib
import json
import re
import tempfile
import unittest

def digest(data):
    return hashlib.sha256(data).hexdigest()

def store_snapshot(source, store):
    """Store each distinct byte sequence once, retaining original filenames."""
    source, store = Path(source), Path(store)
    store.mkdir(parents=True, exist_ok=True)
    manifest = {}
    for path in sorted(source.iterdir()):
        if not path.is_file():
            continue
        data = path.read_bytes()
        key = digest(data)
        target = store / key
        if target.exists():
            if target.read_bytes() != data:
                raise ValueError(f"Corrupt object: {key}")
        else:
            target.write_bytes(data)
        manifest[path.name] = key
    return manifest

def read_asset(store, manifest, name):
    key = manifest[name]
    if not re.fullmatch(r"[a-f0-9]{64}", key):
        raise ValueError("Invalid object identifier")
    data = (Path(store) / key).read_bytes()
    if digest(data) != key:
        raise ValueError("Corrupt object")
    return data

class SnapshotTests(unittest.TestCase):
    def test_shared_and_immutable(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source = root / "source"
            source.mkdir()
            store = root / "objects"
            (source / "task1.js").write_bytes(b"old")
            (source / "logo.png").write_bytes(b"image")
            first = store_snapshot(source, store)
            (source / "task1.js").write_bytes(b"new")
            second = store_snapshot(source, store)
            self.assertEqual(len(list(store.iterdir())), 3)
            self.assertEqual(first["logo.png"], second["logo.png"])
            self.assertEqual(read_asset(store, first, "task1.js"), b"old")
            self.assertEqual(read_asset(store, second, "task1.js"), b"new")

    def test_corruption(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source = root / "source"
            source.mkdir()
            (source / "task1.js").write_bytes(b"old")
            store = root / "objects"
            manifest = store_snapshot(source, store)
            (store / manifest["task1.js"]).write_bytes(b"bad")
            with self.assertRaises(ValueError):
                read_asset(store, manifest, "task1.js")

if __name__ == "__main__":
    unittest.main()
