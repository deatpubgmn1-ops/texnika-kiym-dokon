import os
import zipfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT_ZIP = os.path.join(ROOT, 'public', 'sarbon-market-netlify.zip')

EXCLUDE_DIRS = {'node_modules', 'dist', '.git', '.check_tmp', '__pycache__'}
EXCLUDE_FILES = {'sarbon-market-netlify.zip', 'bun.lock', '.env', '.env.local'}
EXCLUDE_PREFIXES = ('src/assets/images/',)

def build_zip():
    tmp_zip = OUT_ZIP + '.tmp'
    count = 0
    with zipfile.ZipFile(tmp_zip, 'w', compression=zipfile.ZIP_DEFLATED) as zf:
        for dirpath, dirnames, filenames in os.walk(ROOT):
            dirnames[:] = [d for d in dirnames if d not in EXCLUDE_DIRS]
            for fn in filenames:
                if fn in EXCLUDE_FILES:
                    continue
                full = os.path.join(dirpath, fn)
                rel = os.path.relpath(full, ROOT).replace('\\', '/')
                if any(rel.startswith(p) for p in EXCLUDE_PREFIXES):
                    continue
                zf.write(full, arcname=f'sarbon-market/{rel}')
                count += 1
    os.replace(tmp_zip, OUT_ZIP)
    size_kb = os.path.getsize(OUT_ZIP) // 1024
    print(f'Created {OUT_ZIP} with {count} files ({size_kb} KB)')

if __name__ == '__main__':
    build_zip()
