import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkExternalLinks } from '../scripts/check-external-links.mjs';
test('Offline-Lizenzen im gemeinsamen Impressum und im Android-Build', () => {
  const sources = ['../../impressum.html'];
  if (process.env.CI) sources.push('../www/impressum.html');
  for (const path of sources) {
    const html = readFileSync(new URL(path,import.meta.url),'utf8');
    checkExternalLinks('impressum.html', html);
    assert.equal((html.match(/Permission is hereby granted/g)||[]).length,3);
    for(const text of ['Drifty Co.', '2020-present Ionic', '2025 Ionic', 'Apache Cordova', 'END OF TERMS AND CONDITIONS', 'ionfilesystem-android']) assert.ok(html.includes(text), text);
  }
});
