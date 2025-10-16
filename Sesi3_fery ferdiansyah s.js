//fery Ferdiansyah s

let n = 5; // tinggi segitiga
let hasil = "";

for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= i; j++) {
    hasil += "*";
  }
  hasil += "\n";
}

console.log(hasil);