/**
 * @desc see:https://leetcode.com/problems/find-edges-in-shortest-paths/description/
 */

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {boolean[]}
 */
var findAnswer = function(n, edges) {
  const m = edges.length;
  const g = Array.from({ length: n }, () => []);
  for (let i = 0; i < m; i++) {
    const [a, b, w] = edges[i];
    g[a].push([b, w, i]);
    g[b].push([a, w, i]);
  }

  const dist = new Float64Array(n).fill(Infinity);
  dist[0] = 0;
  const pq = new Heap((a, b) => a[0] - b[0]);
  pq.push([0, 0]);

  while (pq.size) {
    const [da, a] = pq.pop();
    if (da > dist[a]) continue;
    for (const [b, w] of g[a]) {
      const nd = da + w;
      if (nd < dist[b]) {
        dist[b] = nd;
        pq.push([nd, b]);
      }
    }
  }

  const ans = new Array(m).fill(false);
  if (dist[n - 1] === Infinity) return ans;

  const vis = new Uint8Array(n);
  const q = [n - 1];
  vis[n - 1] = 1;
  for (let head = 0; head < q.length; head++) {
    const a = q[head];
    const da = dist[a];
    for (const [b, w, idx] of g[a]) {
      if (dist[b] + w === da) {
        ans[idx] = true;
        if (!vis[b]) {
          vis[b] = 1;
          q.push(b);
        }
      }
    }
  }
  return ans;
};
