/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-reach-target-with-limited-power/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} power
 * @param {number[]} cost
 * @param {number} source
 * @param {number} target
 * @return {number[]}
 */
function minTimeMaxPower(n, edges, power, cost, source, target) {
    const inf = 1e18;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v, t] of edges){
        g[u].push([
            v,
            t
        ]);
    }
    const dist = Array.from({
        length: n
    }, ()=>Array(power + 1).fill(inf));
    const pq = new _PQ((a, b)=>{
        if (a[0] !== b[0]) return a[0] - b[0];
        return a[1] - b[1];
    });
    dist[source][power] = 0;
    pq.enqueue([
        0,
        -power,
        source
    ]);
    while(!pq.isEmpty()){
        const [d, negp, u] = pq.dequeue();
        let p = -negp;
        if (u === target) return [
            d,
            p
        ];
        if (d > dist[u][p] || p < cost[u]) continue;
        p -= cost[u];
        for (const [v, t] of g[u]){
            const nd = d + t;
            if (nd < dist[v][p]) {
                dist[v][p] = nd;
                pq.enqueue([
                    nd,
                    -p,
                    v
                ]);
            }
        }
    }
    return [
        -1,
        -1
    ];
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
