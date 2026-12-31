// SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
const test=require('node:test'),assert=require('node:assert');
const {venus,tide,heliacal}=require('../js/planets.js'),{sun,wrap}=require('../js/astronomy.js'),{altaz}=require('../js/sky.js');
test('Venus en 2026: máxima elongación y conjunción inferior',()=>{
  const a=venus(Date.UTC(2026,7,15)),b=venus(Date.UTC(2026,9,24)),c=venus(Date.UTC(2027,0,3));
  assert.ok(a.east&&Math.abs(a.elong-45.9)<0.5);
  assert.ok(b.elong<8&&b.lit<0.02);
  assert.ok(!c.east&&c.elong>46);
});
test('orto helíaco de Sirio a 30° N, en verano',()=>{
  const alt=(t,f,l)=>{const S=sun(t),H=wrap(l-S.lon);return[altaz(f,S.dec,H)[0],H<0]};
  const d=new Date(heliacal(2026,30,31,alt).rising).toISOString().slice(5,10);
  assert.ok(d>'07-25'&&d<'08-15',d);
});
test('mareas vivas y muertas',()=>{
  const v=[...Array(30)].map((_,i)=>tide(Date.UTC(2026,0,1+i)).strength);
  assert.ok(Math.max(...v)>0.98&&Math.min(...v)<0.42);
});
