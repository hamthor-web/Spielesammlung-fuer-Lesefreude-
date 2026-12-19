import test from 'node:test';
import assert from 'node:assert/strict';
import { backTarget } from '../src/navigation.mjs';

test('Zurueck fuehrt aus allen sieben Spielen zur zugehoerigen Auswahl', () => {
  for (const id of ['freizeit', 'sport', 'maerchen']) assert.equal(backTarget('#spiel-' + id), 'dice');
  for (const id of ['herbstgeschichten', 'fussballgeschichten']) assert.equal(backTarget('#spiel-' + id), 'stories');
  for (const id of ['finde-fehler', 'verruecktes-fussball']) assert.equal(backTarget('#spiel-' + id), 'crazy');
});

test('Zurueck fuehrt aus jeder Kategorie ins Startmenue', () => {
  for (const hash of ['#dice', '#stories', '#crazy', '']) assert.equal(backTarget(hash), 'home');
});

test('Für Erwachsene ist in der Haupt- und Spielauswahl, nicht in laufenden Spielen oder Intros sichtbar', async () => {
  const { readFileSync } = await import('node:fs');
  const vm = await import('node:vm');
  const source = readFileSync(new URL('../src/navigation.mjs', import.meta.url), 'utf8');
  const web = readFileSync(new URL('../../native-runtime.js', import.meta.url), 'utf8');
  const html = readFileSync(new URL('../../home.html', import.meta.url), 'utf8');
  const expressions = [
    source.match(/bar\.querySelector\('#appAdults'\)\.hidden = (.*);/)[1],
    web.match(/\.querySelector\("#appAdults"\)\.hidden=([^;]+?),\w+\.querySelector\("#appGoHome"\)/)[1]
  ];
  for (const expression of expressions) {
    for (const hash of ['', '#home', '#dice', '#stories', '#crazy']) assert.equal(vm.runInNewContext(expression,{location:{hash}}),false,hash);
    for (const hash of ['#intro-dice','#intro-stories','#intro-crazy','#spiel-sport','#spiel-freizeit','#spiel-maerchen','#spiel-herbstgeschichten','#spiel-fussballgeschichten','#spiel-verruecktes-fussball','#spiel-finde-fehler']) assert.equal(vm.runInNewContext(expression,{location:{hash}}),true,hash);
  }
  assert.match(html,/history\.pushState\(\{game:id\},'', '#spiel-'\+id\);dispatchEvent\(new PopStateEvent\('popstate'\)\)/);
});

test('Versionierte Web-Skripte stimmen mit den gemeinsamen Quellen überein und sind offline gelistet', async () => {
  const { readFileSync } = await import('node:fs');
  const read = path => readFileSync(new URL('../../'+path,import.meta.url),'utf8');
  const html=read('home.html'), sw=read('sw.js');
  const scripts=['native-runtime','web-update'];
  for(const name of scripts){
    const file=html.match(new RegExp('<script src="\\./'+name+'-(\\d+\\.\\d+\\.\\d+)\\.js"'))?.[1];
    assert.ok(file,name);
    const versioned=name+'-'+file+'.js';
    assert.equal(read(versioned),read(name+'.js'));
    assert.ok(sw.includes('"./'+versioned+'"'));
  }
  if(process.env.CI){
    const generated=read('android-app/www/home.html');
    assert.match(generated,/<script src="\.\/native-runtime\.js"><\/script>/);
    assert.doesNotMatch(generated,/native-runtime-\d|web-update(?:-\d|\.js)/);
  }
});
