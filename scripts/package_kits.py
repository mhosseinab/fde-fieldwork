"""Build/check downloadable kits against their complete, checked-in sources."""
from __future__ import annotations

import argparse
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
KITS = {
    "practice": ("practice-kit", "northstar-practice-kit"),
    "deployment": ("deployment-kit", "northstar-deployment-kit"),
}
IGNORED_PARTS = {"__pycache__", ".git", ".venv", "node_modules"}
IGNORED_SUFFIXES = {".pyc", ".pyo", ".sqlite", ".sqlite3", ".db", ".log"}


def files(source: Path, prefix: str):
    result = {}
    for path in sorted(source.rglob("*")):
        relative = path.relative_to(source)
        if not path.is_file() or any(p in IGNORED_PARTS for p in relative.parts):
            continue
        if path.suffix in IGNORED_SUFFIXES or path.name.endswith(("-wal", "-shm", "-journal")) or path.name == ".DS_Store":
            continue
        result[prefix + "/" + relative.as_posix()] = path
    if not result:
        raise ValueError(f"No source files found in {source}")
    return result


def check(source, prefix, destination):
    expected = files(source, prefix)
    with ZipFile(destination) as archive:
        if archive.testzip() is not None:
            raise ValueError(f"Corrupt archive: {destination}")
        names = archive.namelist()
        if len(names) != len(set(names)) or set(names) != set(expected):
            raise ValueError(f"Archive file list differs from source: {destination}")
        for name, path in expected.items():
            if archive.read(name) != path.read_bytes():
                raise ValueError(f"Archive contains outdated source: {name}")
    return len(expected)


def build(source, prefix, destination):
    destination.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(destination, "w", compression=ZIP_DEFLATED, compresslevel=9) as archive:
        for name, path in files(source, prefix).items():
            info = ZipInfo(name, date_time=(2026, 12, 23, 0, 0, 0))
            info.compress_type = ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            archive.writestr(info, path.read_bytes())
    return check(source, prefix, destination)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--build", action="store_true")
    mode.add_argument("--check", action="store_true")
    parser.add_argument("--kit", choices=tuple(KITS), help="Default: both kits")
    args = parser.parse_args()
    for name in ([args.kit] if args.kit else KITS):
        source, prefix = KITS[name]
        destination = ROOT / "dist" / "downloads" / (prefix + ".zip")
        count = (build if args.build else check)(ROOT / source, prefix, destination)
        print(f"{destination.name}: {count} source files match exactly")


if __name__ == "__main__":
    main()
