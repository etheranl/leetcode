/**
 * @desc see:https://leetcode.com/problems/find-the-k-sum-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var kSum = function(nums, k) {
  const maxSum = nums.reduce((sum, num) => sum + Math.max(0, num), 0);
  const absoluteNums = nums.map(num => Math.abs(num)).sort((a, b) => a - b);
  const maxHeap = new _PQ((a, b) => a[0] - b[0]);
  maxHeap.enqueue([-maxSum + absoluteNums[0], 0]);
  let nextSum = -maxSum;

  for (let iteration = 0; iteration < k - 1; iteration++) {
    [nextSum, i] = maxHeap.dequeue();

    if (i + 1 < absoluteNums.length) {
      maxHeap.enqueue([nextSum - absoluteNums[i] + absoluteNums[i + 1], i + 1]);
      maxHeap.enqueue([nextSum + absoluteNums[i + 1], i + 1]);
    }
  }

  return -nextSum;
};

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
