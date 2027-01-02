const assert=require('assert');const C=require('../core.js');
let n=0;const eq=(a,b)=>{assert.strictEqual(a,b);n++;};const ok=v=>{assert.ok(v);n++;};
// Original behaviour
eq(C.summarise('Market don open. Prices don fall.'),'Market don open.');
ok(C.validDuration(90)&&!C.validDuration(121));
eq(C.filterChannel([{channel:'A'},{channel:'B'}],'A').length,1);
// Edge cases added 2026-12-24
eq(C.summarise(''),'');
eq(C.summarise(null),'');
eq(C.summarise('  Road don clear!  Drive safe.'),'Road don clear!');
const long=C.summarise('word '.repeat(40).trim());
ok(long.length<=90&&long.endsWith('...')&&!long.slice(0,-3).endsWith('wor')); // word-boundary truncation
eq(C.validDuration(120),true); // cap is inclusive
eq(C.validDuration(0),false);
eq(C.validDuration(-5),false);
eq(C.validDuration('90'),false); // no string coercion from form fields
eq(C.validDuration(true),false);
eq(C.validDuration(NaN),false);
eq(C.validDuration(Infinity),false);
eq(C.filterChannel([{channel:'A'},{channel:'B'}],'').length,2); // empty channel = all
eq(C.filterChannel(null,'A').length,0); // non-array safe
eq(C.filterChannel([{channel:'A'},null],'A').length,1); // null entries skipped
// Edge cases added 2026-12-25
eq(C.filterChannel([{channel:'Bauchi Market'},{channel:'ATBU'}],' bauchi market ').length,1); // case/space-insensitive channel
eq(C.filterChannel([{channel:'A'},{}],'A').length,1); // post without channel does not crash/match
eq(C.summarise('Market  don\nopen.  Prices fall.'),'Market don open.'); // whitespace collapsed
// Edge cases added 2026-12-26: title/initial full stops are not sentence ends.
eq(C.summarise('Dr. Bello don arrive. Market don open.'),'Dr. Bello don arrive.');
eq(C.summarise('A. Bello talk say road clear. Drive safe.'),'A. Bello talk say road clear.');
eq(C.summarise('Dr.'),'Dr.'); // lone title does not pull in "undefined"
eq(C.summarise('Road clear. Dr. Bello dey come.'),'Road clear.'); // real sentence end still wins
// Edge cases added 2027-01-01: very long input is capped, not frozen on.
eq(C.summarise('Market don open. '+'x'.repeat(50000)),'Market don open.');
ok(C.summarise('word '.repeat(20000)).length<=90);
eq(C.summarise(' '.repeat(20000)+'Road clear. Drive safe.'),'Road clear.');
// Edge cases added 2027-01-02: an ellipsis is not a sentence end.
eq(C.summarise('Wait... market don open. Prices fall.'),'Wait... market don open.');
eq(C.summarise('Hmm... road clear! Drive safe.'),'Hmm... road clear!');
eq(C.summarise('Wait...'),'Wait...'); // lone ellipsis pulls in no "undefined"
console.log('ALL TESTS PASS ('+n+' assertions)');
