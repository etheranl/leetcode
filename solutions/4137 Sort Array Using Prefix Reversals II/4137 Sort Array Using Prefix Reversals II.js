/**
 * @desc see:https://leetcode.com/problems/sort-array-using-prefix-reversals-ii/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} pre
 * @param {number[]} cost
 * @return {number}
 */
function sortArray(nums, pre, cost) {
    const n = nums.length;
    const start = nums.join(',');
    const target = Array.from({
        length: n
    }, (_, i)=>i).join(',');
    const dist = new Map([
        [
            start,
            0
        ]
    ]);
    const pq = new _PQ((a, b)=>a[0] - b[0]);
    pq.enqueue([
        0,
        start
    ]);
    while(!pq.isEmpty()){
        const [d, x] = pq.dequeue();
        if (d > dist.get(x)) {
            continue;
        }
        if (x === target) {
            return d;
        }
        const a = x.split(',').map(Number);
        for (const [i, k] of pre.entries()){
            const y = [
                ...a.slice(0, k).reverse(),
                ...a.slice(k)
            ].join(',');
            const nd = d + cost[i];
            if (nd < (dist.get(y) ?? Infinity)) {
                dist.set(y, nd);
                pq.enqueue([
                    nd,
                    y
                ]);
            }
        }
    }
    return -1;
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
