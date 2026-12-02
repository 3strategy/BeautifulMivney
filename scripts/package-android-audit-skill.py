#!/usr/bin/env python3
"""Build or check the student skill ZIP: python3 scripts/package-android-audit-skill.py [--check]."""
from argparse import ArgumentParser
from io import BytesIO
from pathlib import Path
from zipfile import ZIP_STORED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
NAME = "android-project-concept-audit"
SOURCE = ROOT / ".agents" / "skills" / NAME
TARGET = ROOT / "assets" / "downloads" / f"{NAME}.zip"
FILES = (
    "SKILL.md",
    "agents/openai.yaml",
    "references/comparison-method.md",
    "references/smartphone-rubric.md",
    "references/student-self-check.md",
    "references/teaching-and-defense.md",
    "scripts/Invoke-AndroidConceptAudit.ps1",
    "scripts/Test-AndroidConceptAudit.ps1",
    "scripts/compare_android_projects.py",
    "scripts/test_comparison.py",
)


def build():
    output = BytesIO()
    with ZipFile(output, "w", compression=ZIP_STORED) as archive:
        for name in FILES:
            entry = ZipInfo(f"{NAME}/{name}", date_time=(1980, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            source = SOURCE / name
            if not source.resolve().is_relative_to(SOURCE.resolve()):
                raise SystemExit(f"Source escapes skill folder: {name}")
            data = source.read_bytes().replace(b"\r\n", b"\n")
            archive.writestr(entry, data)
    return output.getvalue()


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="fail if ZIP is stale; do not write")
    args = parser.parse_args()
    expected = build()
    if args.check:
        if not TARGET.is_file() or TARGET.read_bytes() != expected:
            raise SystemExit(f"{TARGET.relative_to(ROOT)} is missing or stale; rerun without --check")
    else:
        TARGET.parent.mkdir(parents=True, exist_ok=True)
        TARGET.write_bytes(expected)
    print(f"{TARGET.relative_to(ROOT)}: {len(FILES)} skill files, {len(expected)} bytes")
