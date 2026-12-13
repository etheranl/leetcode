/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-achieve-at-least-k-peaks/description/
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
 * @return {number}
 */
var minOperations = function(nums, k) {
  const n = nums.length;
  if (2 * k > n) return -1;
  if (k === 0) return 0;
  const removed = new Uint8Array(n);
  const left = new Int32Array(n);
  const right = new Int32Array(n);
  const cost = new Int32Array(n);
  const heap = new Heap((a, b) => a[0] - b[0]);

  for (let i = 0; i < n; i++) {
    const l = (i - 1 + n) % n;
    const r = (i + 1) % n;
    left[i] = l;
    right[i] = r;
    const need = Math.max(nums[l], nums[r]) + 1 - nums[i];
    cost[i] = need > 0 ? need : 0;
    heap.push([cost[i], i]);
  }

  let result = 0;
  while (heap.size > 0) {
    const [c, i] = heap.pop();
    if (removed[i]) continue;
    result += c;
    if (--k === 0) break;
    const l = left[i];
    const r = right[i];
    cost[i] = cost[l] + cost[r] - cost[i];
    heap.push([cost[i], i]);
    removed[l] = 1;
    removed[r] = 1;
    const nl = left[l];
    const nr = right[r];
    left[i] = nl;
    right[i] = nr;
    right[nl] = i;
    left[nr] = i;
  }
  return result;
};
