// node test.js
const a = require('assert'), html = require('fs').readFileSync(__dirname + '/index.html', 'utf8')
const { pruefen, nachbar, strophen, istTeil } = eval(`(()=>{${html.split('// --- Logik')[1].replace(/^.*\n/, '').split('// --- Ende Logik')[0]};return{pruefen,nachbar,strophen,istTeil}})()`)
for (const x of [null, 5, {}, { listen: [] }]) a.throws(() => pruefen(x))
const d = pruefen({ band: [{ id: 1, name: 'X' }], lieder: [{ id: 'a', titel: 'A', text: 7 }], listen: [{ id: 'l', name: 'L', folge: [{ lied: 'a' }, { lied: 'weg' }, { trenner: 'Pause' }, null] }] })
a.deepEqual(d.listen[0].folge, [{ lied: 'a' }, { trenner: 'Pause' }]); a.equal(d.lieder[0].text, ''); a.deepEqual(pruefen(JSON.parse(JSON.stringify(d))), d)
const f = [{ lied: 'a' }, { trenner: 'Pause' }, { lied: 'b' }]
a.deepEqual(nachbar(f, 0, 1), { i: 2, trenner: ['Pause'] }); a.equal(nachbar(f, 2, 1), null); a.equal(nachbar(f, 2, -1).i, 0); a.equal(nachbar([], 0, 1), null)
a.deepEqual(strophen('a\r\nb\n \n\n c \n'), [['a', 'b'], ['c']])
for (const z of ['Refrain:', 'Refrain: 2x', '[Strophe 1]', 'Strophe 2:', 'Refrain/Chorus 2X', '2. Strophe', 'Bridge:', 'Solos:', 'ENDE']) a(istTeil(z), z)
for (const z of ['Ende der Nacht', 'Vers um Vers', 'Solo bin ich', 'Ich singe']) a(!istTeil(z), z)
console.log('ok')
