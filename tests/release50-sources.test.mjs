import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {publicSources, sourcesFor} from '../src/data/publicSources.js';
import {countriesData} from '../src/data/countriesData.js';
const read = p => readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('release 50 lists each official link in both store descriptions',()=>{
  for(const lang of ['ar','en']){
    const text=read('reports/releases/TrustedOffices-50-'+lang+'.txt');
    assert.ok(text.length<4000);
    assert.deepEqual(text.match(/https:\/\/\S+/g),sourcesFor(lang).map(s=>s.url));
    for(const {label} of sourcesFor(lang))assert.ok(text.includes(label));
  }
  for(const c of countriesData) assert.ok(publicSources[c.name]);
});
test('excluded directories stay out of the app and landing page',()=>{
  for(const path of ['src/App.jsx','src/data/countriesData.js','src/data/studyAbroadOfficesSeed.js','index.html','public/about.html','public/terms.html']){
    assert.doesNotMatch(read(path),/أمريكا|الاتحاد الأوروبي|أوروبا|from ".*(?:saudi|america|eu)OfficesData"/);
  }
});
