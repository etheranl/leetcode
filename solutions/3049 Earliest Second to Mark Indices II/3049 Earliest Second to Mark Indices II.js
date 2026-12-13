/**
 * @desc see:https://leetcode.com/problems/earliest-second-to-mark-indices-ii/description/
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
 * @param {number[]} changeIndices
 * @return {number}
 */
var earliestSecondToMarkIndices = function(nums, changeIndices) {
  const n = nums.length;
  const m = changeIndices.length;
  const firstIdx = new Int32Array(n).fill(-1);
  for (let i = m - 1; i >= 0; i--) {
    const idx = changeIndices[i] - 1;
    if (nums[idx] > 0) firstIdx[idx] = i;
  }

  let total = n;
  let minOps = n;
  for (let i = 0; i < n; i++) {
    total += nums[i];
    minOps += firstIdx[i] !== -1 ? 1 : nums[i];
  }

  const check = (t) => {
    const minHeap = new Heap((a, b) => a - b);
    let saved = 0;
    let cnt = 0;
    for (let i = t - 1; i >= 0; i--) {
      const idx = changeIndices[i] - 1;
      if (i !== firstIdx[idx]) {
        cnt++;
        continue;
      }
      const val = nums[idx];
      minHeap.push(val);
      saved += val;
      if (cnt > 0) {
        cnt--;
      } else {
        cnt++;
        saved -= minHeap.pop();
      }
    }
    return total - (saved + minHeap.size) <= cnt;
  };

  let left = minOps;
  let right = m;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (check(mid)) {
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }
  return left <= m ? left : -1;
};
