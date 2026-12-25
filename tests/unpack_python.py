"""Unpacks the Pyodide 0.27.7 archives into plain files for py/ (claude.ai pages can't hold archives).
Usage: python3 -I unpack_python.py <pyodide folder> <app/py folder>"""
import json, pathlib, re, shutil, sys, zipfile
src, out = map(pathlib.Path, sys.argv[1:3]); shutil.rmtree(out, ignore_errors=True); out.mkdir(parents=True)
for n in ('pyodide.js', 'pyodide.asm.js', 'pyodide.asm.wasm', 'pyodide-lock.json'): shutil.copy(src / n, out / n)
SKIP = re.compile(r'(^|/)tests?/|\.pyi$|\.(h|c|a|lib|pxd|pyx|f90|ini|bat|exe)$|^numpy/(f2py|distutils)/.*(src|backends)/')
for key, pat in {'stdlib': 'python_stdlib.zip', 'numpy': 'numpy-*.whl', 'sqlite3': 'sqlite3-*.whl'}.items():
    z = zipfile.ZipFile(next(src.glob(pat))); text, wasm = {}, {}
    for n in z.namelist():
        if n.endswith('/') or (key != 'stdlib' and SKIP.search(n)): continue
        b = z.read(n)
        if b[:4] == b'\0asm': f = f'{key}-{len(wasm)}.wasm'; wasm[n] = f; (out / f).write_bytes(b)
        else: text[n] = b.decode('utf-8')
    (out / f'{key}.json').write_text(json.dumps({'text': text, 'wasm': wasm}, ensure_ascii=False), encoding='utf-8')
    print(key, len(text), 'text', len(wasm), 'wasm')
