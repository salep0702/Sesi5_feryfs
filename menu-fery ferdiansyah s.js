// menu.js
// Fery Ferdiansyah s

const { hitung } = require('./rumus');

const args = process.argv.slice(2); // ambil argumen setelah 'node menu.js'

if (args.length !== 3) {
  console.log('Cara pakai: node menu.js <angka1> <operator> <angka2>');
  console.log('Contoh: node menu.js 10 * 5');
  process.exit(1);
}

const [aStr, operator, bStr] = args;
const a = parseFloat(aStr);
const b = parseFloat(bStr);

if (isNaN(a) || isNaN(b)) {
  console.log('Error: Masukkan angka yang valid!');
  process.exit(1);
}
