// SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
const test=require('node:test'),assert=require('node:assert');
const {kinOf,thirteenMoons,PORTALS}=require('../js/calendars.js');
test('kines de referencia del Dreamspell',()=>{
  assert.strictEqual(kinOf(1987,6,26),34);
  assert.strictEqual(kinOf(2012,11,21),207);
  assert.strictEqual(kinOf(2013,6,26),164);
  assert.strictEqual(kinOf(2028,1,29),null);
  assert.strictEqual(kinOf(2028,2,1),kinOf(2028,1,28)%260+1);
});
test('52 portales simétricos',()=>{
  assert.strictEqual(PORTALS.length,52);
  assert.ok(PORTALS.every(k=>PORTALS.includes(261-k)));
});
test('cuenta de 13 lunas',()=>{
  assert.deepStrictEqual(thirteenMoons(2026,6,26),{moon:1,day:1});
  assert.deepStrictEqual(thirteenMoons(2026,6,25),{out:true});
});
