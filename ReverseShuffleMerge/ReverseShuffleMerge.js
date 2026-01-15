function reverseShuffleMerge(s) {
  const n = s.length;
  const halfCount = {};
  const used = {};
  const remaining = {};

  for (let ch of s) remaining[ch] = (remaining[ch] || 0) + 1;

  for (let ch of s) halfCount[ch] = (halfCount[ch] || 0) + 1;
  for (let ch in halfCount) halfCount[ch] = Math.floor(halfCount[ch] / 2);

  const stack = [];

  for (let i = n - 1; i >= 0; i--) {
    const ch = s[i];
    remaining[ch]--;

    if (used[ch] === undefined) used[ch] = 0;

    if (used[ch] < halfCount[ch]) {
      while (
        stack.length &&
        stack[stack.length - 1] > ch &&
        used[stack[stack.length - 1]] +
          remaining[stack[stack.length - 1]] -
          1 >=
          halfCount[stack[stack.length - 1]]
      ) {
        const popped = stack.pop();
        used[popped]--;
      }
      stack.push(ch);
      used[ch]++;
    }
  }

  return stack.join("");
}
