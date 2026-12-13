/**
 * @desc see:https://leetcode.com/problems/maximum-spending-after-buying-items/description/
 */

/**
 * @param {number[][]} values
 * @return {number}
 */
function maxSpending(values) {
    const m = values.length;
    const n = values[0].length;
    const pq = new _PQ({
        compare: (a, b)=>a[0] - b[0]
    });
    for(let i = 0; i < m; ++i){
        pq.enqueue([
            values[i][n - 1],
            i,
            n - 1
        ]);
    }
    let ans = 0;
    for(let d = 1; !pq.isEmpty(); ++d){
        const [v, i, j] = pq.dequeue();
        ans += v * d;
        if (j > 0) {
            pq.enqueue([
                values[i][j - 1],
                i,
                j - 1
            ]);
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
