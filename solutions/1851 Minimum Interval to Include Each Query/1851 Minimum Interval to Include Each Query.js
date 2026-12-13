/**
 * @desc see:https://leetcode.com/problems/minimum-interval-to-include-each-query/description/
 */

/**
 * @param {number[][]} intervals
 * @param {number[]} queries
 * @return {number[]}
 */
function minInterval(intervals, queries) {
    const n = intervals.length;
    const m = queries.length;
    intervals.sort((a, b)=>a[0] - b[0]);
    const qs = queries.map((x, i)=>[
            x,
            i
        ]).sort((a, b)=>a[0] - b[0]);
    const ans = Array(m).fill(-1);
    const pq = new _PQ((a, b)=>a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]);
    let i = 0;
    for (const [x, idx] of qs){
        while(i < n && intervals[i][0] <= x){
            const [l, r] = intervals[i];
            pq.enqueue([
                r - l + 1,
                r
            ]);
            i++;
        }
        while(pq.size() > 0 && pq.front()[1] < x){
            pq.dequeue();
        }
        if (pq.size() > 0) {
            ans[idx] = pq.front()[0];
        }
    }
    return ans;
}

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
