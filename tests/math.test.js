const { soma, subtracao, multiplicacao, divisao } = require('../src/math');

describe('Operações matemáticas básicas', () => {
  test('soma: 2 + 3 = 5', () => {
    expect(soma(2, 3)).toBe(5);
  });


  });
