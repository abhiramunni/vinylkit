const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/vinylkit/',pretendToBeVisual:true,beforeParse(w){w.addEventListener('error',e=>errors.push(e.message))}});
const d=dom.window.document,$=id=>d.getElementById(id),fire=el=>el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
// seed: 4 records, paid 1800+1200+950+2400=6350, plays 12+8+5+15=40, stylus 208h + 60min = 209.0h
ok($('stCount').textContent==='4','count 4');
ok($('stPaid').textContent==='₹6,350','paid '+$('stPaid').textContent);
ok($('stPlays').textContent==='40','plays 40');
ok($('stStylus').textContent==='209.0 h','stylus stat '+$('stStylus').textContent);
ok($('stylusHours').textContent==='209.0','stylus hours');
ok($('stylusNote').textContent.includes('21%'),'stylus pct '+$('stylusNote').textContent);
ok($('stylusNote').textContent.includes('791 hours'),'stylus left '+$('stylusNote').textContent);
ok($('ledAvg').textContent==='₹1,588','avg '+$('ledAvg').textContent);
ok($('ledOldest').textContent.includes('1968'),'oldest');
ok($('ledMost').textContent.includes('Carnatic Dawn'),'most played');
ok($('ledDue').textContent.includes('1 record'),'due 1');
// side: 272+310+228+365=1175s=19:35 sweet spot
ok($('sideVerdict').textContent.includes('19:35'),'side total '+$('sideVerdict').textContent);
ok($('sideVerdict').textContent.includes('sweet spot'),'side verdict');
ok(d.querySelectorAll('#sideList li').length===4,'4 tracks');
ok($('remaining').textContent.includes('side 19:35'),'remaining label');
// deck defaults
ok($('nowTitle').textContent.includes('Midnight Raga'),'now title');
ok($('discTitle').textContent==='Midnight Raga','disc label');
ok($('speedBtn').textContent.includes('33'),'speed 33');
// play / pause
$('playBtn').click();
ok($('disc').classList.contains('spinning'),'disc spinning');
ok($('tonearm').classList.contains('down'),'tonearm down');
ok($('playBtn').textContent.includes('Lift'),'play btn lift');
$('playBtn').click();
ok(!$('disc').classList.contains('spinning'),'disc stopped');
// speed toggle
$('speedBtn').click();ok($('speedBtn').textContent.includes('45'),'speed 45');
$('speedBtn').click();ok($('speedBtn').textContent.includes('33'),'speed back');
// add track 6:00 -> 25:35 tight
$('trackName').value='Encore <b>x</b>';$('trackLen').value='6:00';$('addTrackBtn').click();
ok($('sideVerdict').textContent.includes('25:35'),'side 25:35 '+$('sideVerdict').textContent);
ok($('sideVerdict').textContent.includes('tight'),'tight verdict');
ok($('sideList').innerHTML.includes('&lt;b&gt;'),'track name escaped');
// bad length rejected
$('trackLen').value='abc';$('addTrackBtn').click();
ok(d.querySelectorAll('#sideList li').length===5,'bad length rejected');
// remove encore
d.querySelector('[data-deltrack="4"]').click();
ok($('sideVerdict').textContent.includes('19:35'),'back to 19:35');
// log side: 1175s -> 20 min, plays 41, stylus 209.3h
$('logBtn').click();
ok($('stPlays').textContent==='41','plays 41 after log');
ok($('stStylus').textContent==='209.3 h','stylus after log '+$('stStylus').textContent);
ok($('playLog').textContent.includes('Midnight Raga — Side A'),'play log entry');
// shelf render + genre filter
ok(d.querySelectorAll('#shelfGrid .record').length===4,'4 record cards');
ok($('shelfGrid').textContent.includes('Cleaning due'),'due badge');
d.querySelector('[data-genre="Jazz"]').click();
ok(d.querySelectorAll('#shelfGrid .record').length===2,'jazz filter 2');
d.querySelector('[data-genre="All"]').click();
ok(d.querySelectorAll('#shelfGrid .record').length===4,'all filter 4');
// cleaned today clears due
d.querySelector('[data-clean="s2"]').click();
ok($('ledDue').textContent.includes('None'),'due cleared');
ok(!$('shelfGrid').textContent.includes('Cleaning due'),'badge cleared');
// add record
$('rTitle').value='Test <i>LP</i>';$('rArtist').value='QA Band';$('rYear').value='2001';$('rPrice').value='500';$('addRecordBtn').click();
ok($('stCount').textContent==='5','count 5');
ok($('stPaid').textContent==='₹6,850','paid 6850 '+$('stPaid').textContent);
ok($('shelfGrid').innerHTML.includes('&lt;i&gt;'),'record title escaped');
ok($('deckSelect').options.length===5,'deck select 5');
// empty title rejected
$('rTitle').value='';$('addRecordBtn').click();
ok($('stCount').textContent==='5','empty title rejected');
// spin it switches tab + deck
d.querySelector('[data-spin="s4"]').click();
ok($('panel-deck').classList.contains('on'),'deck panel on');
ok($('nowTitle').textContent.includes('Carnatic Dawn'),'deck record switched');
// setup: 100 revs / 180s = 33.33 spot on
ok($('rpmOut').textContent==='33.33','rpm 33.33 '+$('rpmOut').textContent);
ok($('rpmVerdict').textContent.includes('Spot on'),'rpm spot on');
$('inRevs').value='90';fire($('inRevs'));
ok($('rpmOut').textContent==='30.00','rpm 30');
ok($('rpmVerdict').textContent.includes('worth fixing'),'rpm off verdict');
$('inRevs').value='135';$('inSecs').value='180';$('inTarget').value='45';fire($('inTarget'));
ok($('rpmOut').textContent==='45.00','rpm 45');
ok($('rpmVerdict').textContent.includes('Spot on'),'45 spot on');
// tracking force
ok($('forceVerdict').textContent.includes('In range'),'force in range');
ok($('antiSkate').textContent==='1.8','anti-skate 1.8');
$('inForce').value='1.2';fire($('inForce'));
ok($('forceVerdict').textContent.includes('Too light'),'force light');
$('inForce').value='2.6';fire($('inForce'));
ok($('forceVerdict').textContent.includes('Too heavy'),'force heavy');
ok($('antiSkate').textContent==='2.6','anti-skate follows');
// care checklist
ok(d.querySelectorAll('[data-check]').length===7,'7 checks');
const cb=d.querySelector('[data-check="0"]');cb.checked=true;cb.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
ok($('checkProgress').textContent.includes('1 of 7'),'check progress');
// base hours
$('inBaseHours').value='900';$('saveBaseBtn').click();
ok($('stylusNote').textContent.includes('replacement window'),'900h window '+$('stylusNote').textContent);
// new stylus resets
$('newStylusBtn').click();
ok($('stylusHours').textContent==='0.0','new stylus 0');
// guides + tabs
ok(d.querySelectorAll('#guideGrid .card').length===6,'6 guides');
d.querySelector('[data-tab="guides"]').click();
ok($('panel-guides').classList.contains('on'),'guides panel');
ok(!d.querySelector('[data-tab="deck"]').classList.contains('on'),'dock state');
// remove samples (5 records, 4 samples -> 1 left)
$('samplesBtn').click();
ok($('stCount').textContent==='1','samples removed, 1 left');
// intro skip
$('intro').click();
ok($('intro').classList.contains('gone'),'intro skipped');
// no pictographic emoji, no lorem
ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html.replace(/33⅓/g,'')),'no emoji');
ok(!/lorem/i.test(html),'no lorem');
ok(errors.length===0,'zero uncaught errors: '+errors.join(';'));
console.log(pass+'/'+(pass+fail)+' assertions passed');
process.exit(fail?1:0);
