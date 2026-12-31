// SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
const test=require('node:test'),assert=require('node:assert'),fs=require('fs');
const {ZONES,zoneFor,localTime,offsetName}=require('../js/zones.js'),C=require('../js/cities.js');
test('hora oficial de Mieres en invierno y verano',()=>{
  const z=zoneFor(C,43.25,-5.77);
  assert.strictEqual(z.zone,'Europe/Madrid');
  assert.strictEqual(localTime(Date.UTC(2026,11,31,12),z.zone,'es'),'13:00');
  assert.strictEqual(offsetName(Date.UTC(2026,5,21,12),z.zone),'UTC+2');
});
test('todas las zonas son válidas',()=>{
  for(const zone of Object.values(ZONES))assert.ok(localTime(0,zone,'en'),zone);
});
test('SPDX en los archivos nuevos',()=>{
  for(const f of['js/zones.js','js/tabs.js'])assert.ok(fs.readFileSync(f,'utf8').includes('SPDX-License-Identifier: AGPL-3.0-or-later'),f);
});
