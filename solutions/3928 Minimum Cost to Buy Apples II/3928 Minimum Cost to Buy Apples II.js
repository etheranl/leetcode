/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-buy-apples-ii/description/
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
 * @param {number[]} prices
 * @param {number[][]} roads
 * @return {number[]}
 */
var minCost = function(n, prices, roads) {
  const adj = Array.from({ length: 2 * n }, () => []);
  for (let i = 0; i < roads.length; i++) {
    const u = roads[i][0], v = roads[i][1], c = roads[i][2], t = roads[i][3];
    const ret = c * t;
    adj[u].push([v, c]);
    adj[v].push([u, c]);
    adj[u + n].push([v + n, ret]);
    adj[v + n].push([u + n, ret]);
  }
  for (let i = 0; i < n; i++) {
    adj[i].push([i + n, prices[i]]);
  }

  const best = new Float64Array(2 * n);
  const result = new Array(n);

  for (let start = 0; start < n; start++) {
    const target = start + n;
    best.fill(Infinity);
    best[start] = 0;
    best[target] = prices[start];
    const heap = new Heap((a, b) => a[0] - b[0]);
    heap.push([0, start]);
    while (heap.size) {
      const [curr, u] = heap.pop();
      if (curr >= best[target]) break;
      if (curr !== best[u]) continue;
      const neighbors = adj[u];
      for (let i = 0; i < neighbors.length; i++) {
        const v = neighbors[i][0], w = neighbors[i][1];
        const nd = curr + w;
        if (nd < best[v] && nd < best[target]) {
          best[v] = nd;
          if (v !== target) heap.push([nd, v]);
        }
      }
    }
    result[start] = best[target];
  }
  return result;
};
