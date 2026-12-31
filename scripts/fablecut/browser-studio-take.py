"""Run on the isolated upstream V1.1 fixture only, never the live app."""
from playwright.sync_api import sync_playwright,expect
import json, os, subprocess, pathlib, sys, urllib.request, time
native=pathlib.Path(sys.argv[1]).resolve()
cfg=json.loads(subprocess.check_output(['node','scripts/fablecut/qa-studio-take.mjs',str(native)]))
folder=pathlib.Path(cfg['root'])
print(folder,flush=True)
url='http://127.0.0.1:7797'
env={**os.environ,'HOST':'127.0.0.1','PORT':'7797','FABLECUT_DATA_DIR':cfg['data'],'SUES_TAKE_POLICY':cfg['policy'],'SUES_TAKE_ISOLATED':'1'}
server=subprocess.Popen(['node','server.js'],cwd=native,env=env,stdout=open(folder/'host.log','w'),stderr=subprocess.STDOUT)
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN','/usr/bin/chromium'),headless=True,args=['--autoplay-policy=no-user-gesture-required'])
        assert server.poll() is None
        page=browser.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True)
        page.on('pageerror',lambda e:print('browser',e,flush=True))
        page.on('console',lambda m:print(m.text[:220],flush=True) if m.type=='error' else None)
        page.set_default_timeout(12000)
        page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(url+'/') else r.abort())
        page.goto(url)
        D=page.locator('#suesTake')
        def shot(name):
            page.screenshot(path=str(folder/(name+'.png')))
            assert D.locator('dialog').evaluate('n=>n.scrollWidth<=n.clientWidth+1')
        def tap(s):D.get_by_text(s,exact=True).first.tap()
        def state():return D.locator('dialog').inner_text()
        def wait_done():
            D.locator('video, #error:not([hidden])').first.wait_for(timeout=150000)
            print(state()[:410],flush=True)
            shot('result')
            assert not D.locator('#error').is_visible()
        D.locator('#upload').wait_for()
        for width in [360,393,430,820]:
            page.set_viewport_size({'width':width,'height':852 if width<600 else 1120})
            shot('home-'+str(width))
        page.set_viewport_size({'width':393,'height':852})
        D.locator('#file').set_input_files(cfg['source'])
        tap('Tres versiones')
        shot('choices')
        tap('Crear reel')
        shot('loading')
        wait_done()
        assert len(D.locator('nav button').all())==3
        assert (folder/'data/observed').read_text()=='ASR\n'
        page.reload()
        wait_done()
        tap('Editorial')
        tap('Corregir un texto')
        D.locator('details input').fill('Otra pausa.')
        tap('Aplicar corrección')
        D.get_by_text('Preparando',exact=True).first.wait_for(state='hidden',timeout=30000)
        D.locator('video').first.wait_for(timeout=90000)
        assert not D.locator('#error').is_visible()
        shot('corrected')
        for w in [360,430,820]:
            page.set_viewport_size({'width':w,'height':900})
            shot('preview-'+str(w))
        tap('Editar capas')
        D.locator('dialog').wait_for(state='hidden')
        shot_url=folder/'native.png'
        page.screenshot(path=str(shot_url))
        assert (folder/'data/observed').read_text()=='ASR\n'
        print('PASS',flush=True)
        browser.close()
finally:
    server.terminate()
    server.wait(timeout=10)
