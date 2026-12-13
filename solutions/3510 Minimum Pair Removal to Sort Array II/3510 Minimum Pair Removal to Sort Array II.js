/**
 * @desc see:https://leetcode.com/problems/minimum-pair-removal-to-sort-array-ii/description/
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
 * @return {number}
 */
var minimumPairRemoval = function(nums) {
  const n = nums.length;
  if (n <= 1) return 0;

  const val = Float64Array.from(nums);
  const prev = new Int32Array(n);
  const next = new Int32Array(n);
  const ver = new Int32Array(n);
  const heap = new Heap((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));

  let inv = 0;
  for (let i = 0; i < n; i++) {
    prev[i] = i - 1;
    next[i] = i + 1 < n ? i + 1 : -1;
  }
  for (let i = 0; i < n - 1; i++) {
    if (val[i] > val[i + 1]) inv++;
    ver[i] = 1;
    heap.push([val[i] + val[i + 1], i, 1]);
  }

  let ans = 0;
  while (inv > 0) {
    let top;
    while (true) {
      top = heap.pop();
      if (top[2] === ver[top[1]]) break;
    }
    const s = top[0];
    const i = top[1];
    const j = next[i];
    const h = prev[i];
    const k = next[j];

    ans++;
    if (val[i] > val[j]) inv--;
    if (h !== -1 && val[h] > val[i]) inv--;
    if (k !== -1 && val[j] > val[k]) inv--;

    val[i] = s;
    next[i] = k;
    if (k !== -1) prev[k] = i;
    ver[j]++;

    if (h !== -1) {
      if (val[h] > val[i]) inv++;
      ver[h]++;
      heap.push([val[h] + val[i], h, ver[h]]);
    }
    ver[i]++;
    if (k !== -1) {
      if (val[i] > val[k]) inv++;
      heap.push([val[i] + val[k], i, ver[i]]);
    }
  }
  return ans;
};
