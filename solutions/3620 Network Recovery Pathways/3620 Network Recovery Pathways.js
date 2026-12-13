/**
 * @desc see:https://leetcode.com/problems/network-recovery-pathways/description/
 */

/**
 * @param {number[][]} edges
 * @param {boolean[]} online
 * @param {number} k
 * @return {number}
 */
function findMaxPathScore(edges, online, k) {
    const n = online.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    let l = Number.MAX_SAFE_INTEGER;
    let r = 0;
    for (const [u, v, w] of edges){
        if (!online[u] || !online[v]) continue;
        g[u].push([
            v,
            w
        ]);
        l = Math.min(l, w);
        r = Math.max(r, w);
    }
    const check = (mid)=>{
        const INF = Number.MAX_SAFE_INTEGER / 2;
        const dist = new Array(n).fill(INF);
        dist[0] = 0;
        const pq = new _PQ((a, b)=>a[0] - b[0]);
        pq.enqueue([
            0,
            0
        ]);
        while(!pq.isEmpty()){
            const [d, u] = pq.dequeue();
            if (d > k) return false;
            if (u === n - 1) return true;
            if (dist[u] < d) continue;
            for (const [v, w] of g[u]){
                if (w < mid) continue;
                const nd = d + w;
                if (nd < dist[v]) {
                    dist[v] = nd;
                    pq.enqueue([
                        nd,
                        v
                    ]);
                }
            }
        }
        return false;
    };
    while(l < r){
        const mid = l + r + 1 >> 1;
        if (check(mid)) l = mid;
        else r = mid - 1;
    }
    return check(l) ? l : -1;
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
