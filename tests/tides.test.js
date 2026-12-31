// SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
const test=require('node:test'),assert=require('node:assert');
const {tideHeight,SUN_ANGLE}=require('../js/tides.js');
test('dos abultamientos opuestos',()=>{
  assert.ok(Math.abs(tideHeight(1,1,false)-tideHeight(1+Math.PI,1,false))<1e-9);
  assert.ok(tideHeight(1+Math.PI/2,1,false)<0);
});
test('mareas vivas mayores que muertas',()=>{
  const range=moon=>tideHeight(moon,moon,true)-tideHeight(moon+Math.PI/2,moon,true);
  assert.ok(range(SUN_ANGLE)>range(SUN_ANGLE+Math.PI/2));
});
