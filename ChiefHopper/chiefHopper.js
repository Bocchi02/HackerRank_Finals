function chiefHopper(arr) {
  let energy = 0n; // work backwards using BigInt

  for (let i = arr.length - 1; i >= 0; i--) {
    const h = BigInt(arr[i]);
    // energy_before = ceil((energy_after + h) / 2)
    energy = (energy + h + 1n) / 2n;
  }

  return energy.toString();
}
