import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const expected='efddb3d0dc09a54d861652c25bad3db3b19dd4e075db15130bf095c79a37f49e';
for(const game of ['sport','freizeit','maerchen']){
  test(`Katzenton in ${game} entspricht bytegenau der ausgewählten Originaldatei`,()=>{
    const html=readFileSync(new URL(`../../wuerfeln-${game}.html`,import.meta.url),'utf8');
    const matches=[...html.matchAll(/cat:'data:audio\/mpeg;base64,([A-Za-z0-9+/=]+)'/g)];
    assert.equal(matches.length,1);
    assert.equal(createHash('sha256').update(Buffer.from(matches[0][1],'base64')).digest('hex'),expected);
    if(game==='sport'){
      assert.match(html,/cat:soundCat/);
      assert.match(html,/function soundCat\(\)\{ playReal\('cat',\{volume:\.82\}\); \}/);
      assert.match(html,/if\(target==='cat'\)\{ setTimeout\(\(\)=>\{ if\(done\) done\(\); \},2100\); return; \}/);
    }
  });
}
