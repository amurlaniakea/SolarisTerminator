// SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
const test=require('node:test'),assert=require('node:assert');
const {maya,thirteenMoons}=require('../js/calendars.js');
test('21-12-2012 es 4 Ajaw 3 K’ank’in, 13.0.0.0.0',()=>{
  const m=maya(2012,11,21);
  assert.deepStrictEqual([m.tzolkin,m.haab,m.long],['4 Ajaw','3 K’ank’in','13.0.0.0.0']);
});
test('cuenta de 13 lunas',()=>{
  assert.deepStrictEqual(thirteenMoons(2026,6,26),{moon:1,day:1});
  assert.deepStrictEqual(thirteenMoons(2026,6,25),{out:true});
});
