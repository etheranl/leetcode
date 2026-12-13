/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/description/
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
var minOperations = function(nums) {
  const n = nums.length;
  if (n < 3) return -1;

  function slopeTrick(forward) {
    const costs = new Float64Array(n);
    const peaks = new Int32Array(n);
    const maxHeap = new Heap((a, b) => b - a);
    let cost = 0;
    for (let i = 0; i < n; i++) {
      const x = forward ? nums[i] : nums[n - 1 - i];
      let y = x - i;
      if (y < 1) {
        cost += 1 - y;
        y = 1;
      }
      maxHeap.push(y);
      maxHeap.push(y);
      const mx = maxHeap.pop();
      cost += mx - y;
      costs[i] = cost;
      peaks[i] = mx + i;
    }
    return [costs, peaks];
  }

  const [leftCost, leftPeak] = slopeTrick(true);
  const [rightCost, rightPeak] = slopeTrick(false);
  let result = Infinity;
  for (let i = 1; i < n - 1; i++) {
    const j = n - 1 - i;
    const cur = leftCost[i] + rightCost[j] - (Math.min(leftPeak[i], rightPeak[j]) - nums[i]);
    if (cur < result) result = cur;
  }
  return result;
};
