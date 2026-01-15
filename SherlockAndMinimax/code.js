function sherlockAndMinimax(arr, p, q) {
  arr.sort((a, b) => a - b);

  function score(x) {
    // minimum distance from x to any element in arr (using nearest neighbors)
    let lo = 0,
      hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    let best = Infinity;
    if (lo < arr.length) best = Math.min(best, Math.abs(arr[lo] - x));
    if (lo > 0) best = Math.min(best, Math.abs(arr[lo - 1] - x));
    return best;
  }

  let bestM = p;
  let bestF = score(p);

  const fq = score(q);
  if (fq > bestF || (fq === bestF && q < bestM)) {
    bestF = fq;
    bestM = q;
  }

  for (let i = 0; i < arr.length - 1; i++) {
    const a = arr[i],
      b = arr[i + 1];
    const mid = Math.floor((a + b) / 2);

    // check both mid and mid+1 because M must be an integer
    const candidates = [mid, mid + 1];
    for (const x of candidates) {
      if (x < p || x > q) continue;

      // if x is between a and b, nearest is either a or b
      const f = Math.min(x - a, b - x);

      if (f > bestF || (f === bestF && x < bestM)) {
        bestF = f;
        bestM = x;
      }
    }
  }

  return bestM;
}
