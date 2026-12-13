/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-equalize-binary-string/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minOperations = function(s, k) {
  const n = s.length;
  let cnt0 = 0;
  for (let i = 0; i < n; i++) {
    if (s.charCodeAt(i) === 48) cnt0++;
  }
  if (cnt0 === 0) return 0;

  const next = new Int32Array(n + 3);
  for (let i = 0; i <= n + 2; i++) next[i] = i;

  const find = (x) => {
    let r = x;
    while (next[r] !== r) r = next[r];
    while (next[x] !== r) {
      const tmp = next[x];
      next[x] = r;
      x = tmp;
    }
    return r;
  };

  next[cnt0] = find(cnt0 + 2);
  const q = new Int32Array(n + 1);
  let head = 0;
  let tail = 0;
  q[tail++] = cnt0;

  let steps = 0;
  while (head < tail) {
    steps++;
    const end = tail;
    while (head < end) {
      const cur = q[head++];
      const l = cur + k - 2 * (cur < k ? cur : k);
      const minFlip = k - n + cur;
      const r = cur + k - 2 * (minFlip > 0 ? minFlip : 0);
      for (let v = find(l); v <= r; v = find(v)) {
        if (v === 0) return steps;
        next[v] = find(v + 2);
        q[tail++] = v;
      }
    }
  }
  return -1;
};
