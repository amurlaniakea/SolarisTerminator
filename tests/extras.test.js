// SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
const test=require('node:test'),assert=require('node:assert'),fs=require('fs');
const {altaz}=require('../js/sky.js'),C=require('../js/cities.js');
test('altura y acimut',()=>{
  assert.ok(Math.abs(altaz(43.25,0,0)[0]-46.75)<0.01);
  assert.ok(Math.abs(altaz(43.25,0,-90)[1]-90)<0.01);
});
test('ciudades',()=>{
  for(const n of['Mieres','Madrid','Quito','Tromsø','Tokyo','Sydney','New York','Cairo'])
    assert.ok(C.some(c=>c[0]===n),n);
});
test('idiomas de las mejoras',()=>{
  const s=fs.readFileSync('js/extras.js','utf8');
  const n=s.match(/const XK=\[(.*?)\]/)[1].split(',').length;
  for(const l of['es','fr','en'])
    assert.strictEqual(s.match(new RegExp(l+":'([^']*)'"))[1].split('|').length,n,l);
});
