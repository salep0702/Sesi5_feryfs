// rumus.js
// fery Ferdiansyah s

function hitung(operator, a, b) {
  switch (operator) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
    case 'x':
    case 'X':
      return a * b;
    case '/':
      if (b === 0) {
        throw new Error('Tidak bisa membagi dengan 0');
      }
      return a / b;
    default:
      throw new Error(Operator "${operator}" tidak dikenali.);
  }
}

module.exports = { hitung };