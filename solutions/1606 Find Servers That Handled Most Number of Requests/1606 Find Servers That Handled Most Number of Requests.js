/**
 * @desc see:https://leetcode.com/problems/find-servers-that-handled-most-number-of-requests/description/
 */

/**
 * @param {number} k
 * @param {number[]} arrival
 * @param {number[]} load
 * @return {number[]}
 */
function busiestServers(k, arrival, load) {
    const free = new _PQ((a, b)=>a - b);
    for(let i = 0; i < k; ++i){
        free.enqueue(i);
    }
    const busy = new _PQ((a, b)=>a[0] - b[0]);
    const cnt = Array(k).fill(0);
    for(let i = 0; i < arrival.length; ++i){
        const start = arrival[i];
        const end = start + load[i];
        while(!busy.isEmpty() && busy.front()[0] <= start){
            const server = busy.dequeue()[1];
            free.enqueue(i + (server - i % k + k) % k);
        }
        if (free.isEmpty()) {
            continue;
        }
        const server = free.dequeue() % k;
        ++cnt[server];
        busy.enqueue([
            end,
            server
        ]);
    }
    let mx = 0;
    for (const v of cnt){
        mx = Math.max(mx, v);
    }
    const ans = [];
    for(let i = 0; i < k; ++i){
        if (cnt[i] === mx) {
            ans.push(i);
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
