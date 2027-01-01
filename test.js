// node test.js
const a = require('assert'), html = require('fs').readFileSync(__dirname + '/index.html', 'utf8')
const { pruefen, nachbar, strophen, istTeil, markenzeile, mitfuehren } = eval(`(()=>{${html.split('// --- Logik')[1].replace(/^.*\n/, '').split('// --- Ende Logik')[0]};return{pruefen,nachbar,strophen,istTeil,markenzeile,mitfuehren}})()`)
for (const x of [null, 5, {}, { listen: [] }]) a.throws(() => pruefen(x))
const d = pruefen({ band: [{ id: 1, name: 'X' }], lieder: [{ id: 'a', titel: 'A', text: 7 }], listen: [{ id: 'l', name: 'L', folge: [{ lied: 'a' }, { lied: 'weg' }, { trenner: 'Pause' }, null] }] })
a.deepEqual(d.listen[0].folge, [{ lied: 'a' }, { trenner: 'Pause' }]); a.equal(d.lieder[0].text, ''); a.deepEqual(pruefen(JSON.parse(JSON.stringify(d))), d)
const f = [{ lied: 'a' }, { trenner: 'Pause' }, { lied: 'b' }]
a.deepEqual(nachbar(f, 0, 1), { i: 2, trenner: ['Pause'] }); a.equal(nachbar(f, 2, 1), null); a.equal(nachbar(f, 2, -1).i, 0); a.equal(nachbar([], 0, 1), null)
a.deepEqual(strophen('a\r\nb\n \n\n c \n'), [['a', 'b'], ['c']])
for (const z of ['Refrain:', 'Refrain: 2x', '[Strophe 1]', 'Strophe 2:', 'Refrain/Chorus 2X', '2. Strophe', 'Bridge:', 'Post-Refrain', 'Pre-Refrain', 'Solos:', 'ENDE']) a(istTeil(z), z)
for (const z of ['Ende der Nacht', 'Vers um Vers', 'Solo bin ich', 'Ich singe']) a(!istTeil(z), z)
const mk = ms => pruefen({ band: [], listen: [], lieder: [{ id: 'a', marken: ms }] }).lieder[0].marken
a.deepEqual(mk([null, {}, { p: [1] }, { t: ' ' }, { p: ['"><script>', 2], f: 9 }, { t: '2x', z: 1, c: 2, l: 'b', x: 10.4, y: 0, f: 1 }]), [{ z: 0, c: 0, l: '', f: 0, p: [0, 2] }, { z: 1, c: 2, l: 'b', f: 1, t: '2x', x: 10, y: 0 }])
a.equal(markenzeile({ z: 1, l: 'b' }, ['a', 'b']), 1); a.equal(markenzeile({ z: 1, l: 'b' }, ['b', 'x', 'y', 'z', 'b']), 0); a.equal(markenzeile({ z: 9, l: 'weg' }, ['a', 'b']), 1)
const fort = (m, alt, neu) => { const [x] = mitfuehren([m], alt, neu); return [x.z, x.l, x.c] }
a.deepEqual(fort({ z: 2, l: 'R', c: 0 }, 'R\nb\nR\nR', 'n\nn\n\nR\nb\nR\nR'), [4, 'R', 0]) // wiederholte Zeile
a.deepEqual(fort({ z: 1, l: 'abc', c: 2 }, 'x\nabc', 'x\naabc'), [1, 'aabc', 3]); a.deepEqual(fort({ z: 1, l: 'b', c: 0 }, 'a\nb\nc', 'a\nc'), [1, 'c', 0])
a.deepEqual(fort({ z: 1, l: 'b', c: 0 }, '', 'x\ny\nb'), [2, 'b', 0]); a.deepEqual(mitfuehren([{ z: 1, l: 'b', c: 0 }], 'a\nb', ''), [{ z: 1, l: 'b', c: 0 }]); a.deepEqual(fort({ z: 1, l: 'b', c: 0 }, 'a\nb', 'z'), [0, 'z', 0])
console.log('ok')
