/**
 * @desc see:https://leetcode.com/problems/find-minimum-time-to-reach-last-room-ii/description/
 */

/**
 * @param {number[][]} moveTime
 * @return {number}
 */
function minTimeToReach(moveTime) {
    const n = moveTime.length;
    const m = moveTime[0].length;
    const dist = Array.from({
        length: n
    }, ()=>Array(m).fill(Infinity));
    dist[0][0] = 0;
    const pq = new _PQ((a, b)=>a[0] - b[0]);
    pq.enqueue([
        0,
        0,
        0
    ]);
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    while(!pq.isEmpty()){
        const [d, i, j] = pq.dequeue();
        if (d > dist[i][j]) continue;
        if (i === n - 1 && j === m - 1) return d;
        for(let k = 0; k < 4; k++){
            const x = i + dirs[k];
            const y = j + dirs[k + 1];
            if (x >= 0 && x < n && y >= 0 && y < m) {
                const t = Math.max(moveTime[x][y], d) + (i + j) % 2 + 1;
                if (t < dist[x][y]) {
                    dist[x][y] = t;
                    pq.enqueue([
                        t,
                        x,
                        y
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
