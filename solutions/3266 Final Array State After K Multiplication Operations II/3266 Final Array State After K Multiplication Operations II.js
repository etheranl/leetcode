/**
 * @desc see:https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-ii/description/
 */

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} multiplier
 * @return {number[]}
 */
var getFinalState = function(nums, k, multiplier) {
  const MOD = 1000000007n;
  const n = nums.length;
  const res = nums.slice();
  if (multiplier === 1) return res;

  let mx = nums[0];
  const heap = new Heap((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  for (let i = 0; i < n; i++) {
    if (nums[i] > mx) mx = nums[i];
    heap.push([nums[i], i]);
  }

  while (k > 0 && heap.peek()[0] < mx) {
    const top = heap.pop();
    top[0] *= multiplier;
    heap.push(top);
    k--;
  }

  function modPow(base, exp) {
    let ans = 1n;
    let b = BigInt(base) % MOD;
    let e = BigInt(exp);
    while (e > 0n) {
      if ((e & 1n) === 1n) ans = (ans * b) % MOD;
      b = (b * b) % MOD;
      e >>= 1n;
    }
    return ans;
  }

  const q = Math.floor(k / n);
  const rem = k % n;
  const powQ = modPow(multiplier, q);
  const powQ1 = (powQ * BigInt(multiplier)) % MOD;

  for (let i = 0; i < n; i++) {
    const [val, idx] = heap.pop();
    const factor = i < rem ? powQ1 : powQ;
    res[idx] = Number(((BigInt(val) % MOD) * factor) % MOD);
  }
  return res;
};
