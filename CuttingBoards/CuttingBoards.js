function boardCutting(x, y) {
  const MOD = 1e9 + 7;
  x.sort((a, b) => b - a);
  y.sort((a, b) => b - a);
  let total = 0;
  let h = 1,
    v = 1;
  let i = 0,
    j = 0;

  while (i < x.length || j < y.length) {
    if (i < x.length && (j >= y.length || x[i] >= y[j])) {
      total = (total + ((x[i] * h) % MOD)) % MOD;
      v++;
      i++;
    } else {
      total = (total + ((y[j] * v) % MOD)) % MOD;
      h++;
      j++;
    }
  }
  return total;
}
