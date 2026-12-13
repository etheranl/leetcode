/**
 * @desc see:https://leetcode.com/problems/query-kth-smallest-trimmed-number/description/
 */

/**
 * @param {string[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var smallestTrimmedNumbers = function(nums, queries) {
  if (nums.length === 0) return [];

  const result = [];
  const stringLength = nums[0].length;
  let startIndex = 0;

  const maxHeap = new _PQ((a, b) => {
    for (let i = startIndex; i < stringLength; i++) {
      if (nums[a].charAt(i) !== nums[b].charAt(i)) {
        return nums[b].charAt(i).charCodeAt(0) - nums[a].charAt(i).charCodeAt(0);
      }
    }
    return b - a;
  });

  for (let i = 0; i < queries.length; i++) {
    startIndex = stringLength - queries[i][1];
    maxHeap.clear();

    for (let j = 0; j < nums.length; j++) {
      maxHeap.enqueue(j);
      if (maxHeap.size() > queries[i][0]) {
        maxHeap.dequeue();
      }
    }

    result[i] = maxHeap.dequeue();
  }

  return result;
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
