const assert=require('assert');const C=require('../core.js');
assert.strictEqual(C.summarise('Market don open. Prices don fall.'),'Market don open.');assert.ok(C.validDuration(90)&&!C.validDuration(121));assert.strictEqual(C.filterChannel([{channel:'A'},{channel:'B'}],'A').length,1);
console.log('ALL TESTS PASS');
