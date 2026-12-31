// SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
const test=require('node:test'),assert=require('node:assert'),fs=require('fs');
const {sun,event,daylen}=require('../js/astronomy.js');
const near=(a,b,tol)=>assert.ok(Math.abs(a-b)<=tol,a+' vs '+b);
test('equinoccios y solsticios 2026',()=>{
  for(const[g,d]of[[0,'03-20'],[90,'06-21'],[180,'09-23'],[270,'12-21']])
    assert.strictEqual(new Date(event(g,2026)).toISOString().slice(5,10),d);
});
test('declinación y duración del día',()=>{
  near(sun(event(90,2026)).dec,23.44,0.02);
  near(daylen(0,0),12.11,0.02);
  assert.strictEqual(daylen(80,23.4),24);
  assert.strictEqual(daylen(-80,23.4),0);
});
test('SPDX y autoría',()=>{
  for(const f of['index.html','README.md','css/style.css','js/app.js','js/astronomy.js','js/land.js','.github/workflows/pages.yml']){
    const s=fs.readFileSync(f,'utf8');
    assert.ok(s.includes('SPDX-License-Identifier: AGPL-3.0-or-later'),f);
    assert.ok(s.includes('Pedro Sordo Martínez'),f);
  }
});
test('tres idiomas completos',()=>{
  const s=fs.readFileSync('js/app.js','utf8');
  const n=s.match(/const K=\[(.*?)\]/)[1].split(',').length;
  for(const l of['es','fr','en'])
    assert.strictEqual(s.match(new RegExp(l+":'([^']*)'"))[1].split('|').length,n,l);
});
