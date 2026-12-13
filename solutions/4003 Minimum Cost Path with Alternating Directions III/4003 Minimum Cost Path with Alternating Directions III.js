/**
 * @desc see:https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-iii/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} penalty
 * @return {number}
 */
function minCost(m, n, penalty) {
    const dist = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>[
                Infinity,
                Infinity
            ]));
    dist[0][0][1] = 1;
    const pq = _minPQ((x)=>x[0]);
    pq.enqueue([
        1,
        0,
        0,
        1
    ]);
    const dirs = [
        [
            -1,
            0
        ],
        [
            0,
            1
        ],
        [
            0,
            -1
        ],
        [
            1,
            0
        ]
    ];
    while(!pq.isEmpty()){
        const [d, i, j, k] = pq.dequeue();
        if (i === m - 1 && j === n - 1) {
            return d;
        }
        if (d > dist[i][j][k]) {
            continue;
        }
        const p = penalty[i][j];
        let nd = d + p;
        if (nd < dist[i][j][k ^ 1]) {
            dist[i][j][k ^ 1] = nd;
            pq.enqueue([
                nd,
                i,
                j,
                k ^ 1
            ]);
        }
        for(let idx = 0; idx < 4; idx++){
            const [dx, dy] = dirs[idx];
            const x = i + dx;
            const y = j + dy;
            if (0 <= x && x < m && 0 <= y && y < n) {
                nd = d + (x + 1) * (y + 1) + (idx & 1 ^ k) * p;
                if (nd < dist[x][y][k ^ 1]) {
                    dist[x][y][k ^ 1] = nd;
                    pq.enqueue([
                        nd,
                        x,
                        y,
                        k ^ 1
                    ]);
                }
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
function _minPQ(fn) { return new _PQ((a, b) => fn(a) - fn(b)); }
