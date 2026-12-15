"""Phone audit: loads every app concept screen at 320, 375 and 430 px and reports
sideways overflow and console errors. Run a static server from the repo root first:
    python3 -m http.server 8765
    python3 scripts/audit.py            # all app concepts
    python3 scripts/audit.py match wall # just these
Needs Playwright for Python and a Chrome/Chromium (set CHROME=/path if not auto-found)."""
import asyncio, json, os, re, subprocess, sys
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.environ.get('BASE', 'http://localhost:8765')

def concepts():
    js = open(os.path.join(ROOT, 'assets/concepts.js')).read()
    out = subprocess.run(['node', '-e', 'global.window={};eval(require("fs").readFileSync(0,"utf8"));console.log(JSON.stringify(window.MG_CONCEPTS.filter(c=>c.app).map(c=>[c.id,c.pages.map(p=>p.file)])))'], input=js, capture_output=True, text=True)
    return json.loads(out.stdout)

async def main(only):
    bad = 0
    async with async_playwright() as p:
        kw = {'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {}
        b = await p.chromium.launch(**kw)
        for cid, screens in concepts():
            if only and cid not in only: continue
            for w in (320, 375, 430):
                pg = await b.new_page(viewport={'width': w, 'height': 844}, is_mobile=True, has_touch=True)
                errs = []
                pg.on('pageerror', lambda e: errs.append(str(e)))
                await pg.goto(f'{BASE}/concepts/{cid}/app.html#{screens[0]}'); await pg.wait_for_timeout(600)
                for s in screens:
                    await pg.evaluate(f"location.hash='#{s}'"); await pg.wait_for_timeout(350)
                    ov = await pg.evaluate('document.documentElement.scrollWidth - innerWidth')
                    if ov > 0: bad += 1; print(f'  OVERFLOW {cid}#{s} @{w}: {ov}px')
                if errs: bad += 1; print(f'  ERRORS {cid} @{w}: {errs}')
                await pg.close()
            print(f'{cid}: checked {len(screens)} screens at 320/375/430')
        await b.close()
    print('PASS' if not bad else f'FAIL ({bad})'); sys.exit(1 if bad else 0)

asyncio.run(main(sys.argv[1:]))
