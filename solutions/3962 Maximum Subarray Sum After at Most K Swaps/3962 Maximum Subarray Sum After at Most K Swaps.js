/**
 * @desc see:https://leetcode.com/problems/maximum-subarray-sum-after-at-most-k-swaps/description/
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
var maxSum = function(nums, k) {
  const n = nums.length;
  let negCnt = 0;
  let maxVal = -Infinity;
  let posSum = 0;
  for (let i = 0; i < n; i++) {
    const x = nums[i];
    if (x < 0) negCnt++;
    else posSum += x;
    if (x > maxVal) maxVal = x;
  }
  if (negCnt === n) return maxVal;
  if (negCnt <= k) return posSum;

  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];

  const update = (heap, total, x) => {
    if (k === 0) return total;
    if (heap.size < k) {
      heap.push(x);
      return total + x;
    }
    if (x > heap.peek()) {
      total += x - heap.pop();
      heap.push(x);
    }
    return total;
  };

  let result = 0;
  const dp = new Float64Array(n);
  const cmp = (a, b) => a - b;

  for (let i = 0; i < n; i++) {
    const negHeap = new Heap(cmp);
    let total1 = 0;
    for (let j = i; j < n; j++) {
      if (nums[j] < 0) total1 = update(negHeap, total1, -nums[j]);
      dp[j] = total1;
    }
    const posHeap = new Heap(cmp);
    let total2 = 0;
    for (let j = 0; j < i; j++) {
      if (nums[j] >= 0) total2 = update(posHeap, total2, nums[j]);
    }
    for (let j = n - 1; j >= i; j--) {
      const cand = (prefix[j + 1] - prefix[i]) + dp[j] + total2;
      if (cand > result) result = cand;
      if (nums[j] >= 0) {
        total2 = update(posHeap, total2, nums[j]);
        if (total2 > result) result = total2;
      }
    }
  }
  return result;
};
