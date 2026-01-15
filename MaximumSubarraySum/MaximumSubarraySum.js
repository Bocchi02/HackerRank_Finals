function maximumSum(a, m) {
  let prefix = 0;
  let maxSum = 0;
  let prefixSet = [];

  for (let i = 0; i < a.length; i++) {
    prefix = (prefix + a[i]) % m;
    maxSum = Math.max(maxSum, prefix);

    // Binary search inside this loop
    let low = 0,
      high = prefixSet.length;
    while (low < high) {
      let mid = Math.floor((low + high) / 2);
      if (prefixSet[mid] < prefix + 1) low = mid + 1;
      else high = mid;
    }

    if (low < prefixSet.length) {
      maxSum = Math.max(maxSum, (prefix - prefixSet[low] + m) % m);
    }

    // Insert prefix into sorted array
    prefixSet.splice(low, 0, prefix);
  }

  return maxSum;
}
