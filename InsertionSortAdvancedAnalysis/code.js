function insertionSort(arr) {
  // Returns number of shifts (inversions) as BigInt string

  // Coordinate compression
  const sortedVals = Array.from(new Set(arr.slice().sort((a, b) => a - b)));
  const rank = new Map();
  for (let i = 0; i < sortedVals.length; i++) rank.set(sortedVals[i], i + 1); // 1-based

  // Fenwick Tree (BIT) with BigInt counts
  const size = sortedVals.length;
  const bit = Array(size + 2).fill(0n);

  function bitAdd(i, delta) {
    for (let x = i; x <= size; x += x & -x) bit[x] += delta;
  }
  function bitSum(i) {
    let s = 0n;
    for (let x = i; x > 0; x -= x & -x) s += bit[x];
    return s;
  }

  let inv = 0n;

  // Scan from left to right:
  // inversions added by value v = how many previous elements > v
  for (let i = 0; i < arr.length; i++) {
    const r = rank.get(arr[i]);
    const seen = BigInt(i);
    const leq = bitSum(r); // count of previous <= v
    inv += seen - leq; // previous > v
    bitAdd(r, 1n);
  }

  return inv.toString();
}
