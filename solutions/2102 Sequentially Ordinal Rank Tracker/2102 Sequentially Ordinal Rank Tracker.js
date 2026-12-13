/**
 * @desc see:https://leetcode.com/problems/sequentially-ordinal-rank-tracker/description/
 */

var SORTracker = function() {
  this.count = 0;
  this.minHeap = new _PQ((a, b) => a[0] - b[0] || b[1].localeCompare(a[1]));
  this.maxHeap = new _PQ((a, b) => b[0] - a[0] || a[1].localeCompare(b[1]));
};

/**
 * @param {string} name
 * @param {number} score
 * @return {void}
 */
SORTracker.prototype.add = function(name, score) {
  this.minHeap.enqueue([score, name]);
  this.maxHeap.enqueue(this.minHeap.dequeue());
};

/**
 * @return {string}
 */
SORTracker.prototype.get = function() {
  const maxElement = this.maxHeap.dequeue();
  this.minHeap.enqueue(maxElement);

  return maxElement[1];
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
