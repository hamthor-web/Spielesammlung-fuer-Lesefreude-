import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {checkExternalLinks} from '../scripts/check-external-links.mjs';

const url='https://lesespiele.heike-amthor.de/datenschutz';
const link=`<a href="${url}" target="_blank" rel="noopener noreferrer">Datenschutz der Website</a>`;
test('Rechtstexte dürfen geprüfte Webseiten bewusst als Link öffnen',()=>{
 assert.equal(checkExternalLinks('datenschutz.html',link).has(url),true);
});
test('Ein erlaubter Link erlaubt keine automatisch geladenen externen Ressourcen',()=>{
 for(const tag of [`<script src="${url}"></script>`,`<iframe src="${url}"></iframe>`,`<link rel="stylesheet" href="${url}">`,`<img src="//lesespiele.heike-amthor.de/pixel">`]){
  assert.throws(()=>checkExternalLinks('datenschutz.html',link+tag),/Externe Ressource/);
 }
});
test('Externe Links bleiben auf Erwachsenenbereich, Rechtstexte und die genaue Zielliste begrenzt',()=>{
 assert.throws(()=>checkExternalLinks('home.html',link),/Nicht freigegebener/);
 assert.throws(()=>checkExternalLinks('datenschutz.html',link.replace(url,'https://example.com/')),/Nicht freigegebener/);
 assert.throws(()=>checkExternalLinks('datenschutz.html',link.replace('noopener noreferrer','noopener')),/Schutzattribute/);
});

test('Ein statischer Rechtslink erlaubt keinen fetch zum gleichen Ziel',()=>{
 assert.throws(()=>checkExternalLinks('datenschutz.html',link+`<script>fetch('${url}')</script>`),/Externe Laufzeitadresse/);
});

test('Website der Entwicklerin ist nur im Erwachsenenbereich verlinkt; lokale Rechtstexte und E-Mail bleiben erhalten',()=>{
 const paths=['../../home.html'];
 if(process.env.CI) paths.push('../www/home.html');
 const website='https://lesespiele.heike-amthor.de/';
 for(const path of paths){
  const html=readFileSync(new URL(path,import.meta.url),'utf8');
  const panel=html.match(/<dialog\b[^>]*id="adultPanel"[^>]*>([\s\S]*?)<\/dialog>/)?.[1];
  assert.ok(panel);
  assert.ok(panel.includes('Weitere Spiele der Entwicklerin'));
  assert.match(panel,/<a class="adult-link" href="https:\/\/lesespiele\.heike-amthor\.de\/" target="_blank" rel="noopener noreferrer">Website der Entwicklerin<\/a>/);
  assert.equal(html.split(website).length,2);
  assert.ok(checkExternalLinks('home.html',html).has(website));
  for(const name of ['impressum.html','datenschutz.html'])assert.ok(panel.includes('data-legal="'+name+'"'));
  assert.ok(panel.includes('mailto:lesespiele.heike.amthor@gmx.de'));
 }
 assert.throws(()=>checkExternalLinks('wuerfeln-sport.html',`<a href="https://lesespiele.heike-amthor.de/" target="_blank" rel="noopener noreferrer">Website</a>`),/Nicht freigegebener/);
});
