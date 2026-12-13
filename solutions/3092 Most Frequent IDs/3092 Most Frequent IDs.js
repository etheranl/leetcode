/**
 * @desc see:https://leetcode.com/problems/most-frequent-ids/description/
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
 * @param {number[]} freq
 * @return {number[]}
 */
var mostFrequentIDs = function(nums, freq) {
  const n = nums.length;
  const cnt = new Map();
  const heap = new Heap((a, b) => b[0] - a[0]);
  const ans = new Array(n);

  for (let i = 0; i < n; i++) {
    const id = nums[i];
    const next = (cnt.get(id) || 0) + freq[i];
    cnt.set(id, next);
    if (next > 0) heap.push([next, id]);
    while (heap.size && cnt.get(heap.peek()[1]) !== heap.peek()[0]) {
      heap.pop();
    }
    ans[i] = heap.size ? heap.peek()[0] : 0;
  }
  return ans;
};
