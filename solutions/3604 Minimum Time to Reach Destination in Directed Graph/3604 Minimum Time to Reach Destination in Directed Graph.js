/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-reach-destination-in-directed-graph/description/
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
 * @return {number}
 */
var minTime = function(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, s, e] of edges) {
    adj[u].push([v, s, e]);
  }

  const best = new Float64Array(n);
  best.fill(Infinity);
  best[0] = 0;

  const heap = new Heap((a, b) => a[0] - b[0]);
  heap.push([0, 0]);

  while (heap.size) {
    const [curr, u] = heap.pop();
    if (curr !== best[u]) continue;
    if (u === n - 1) return curr;
    for (const [v, s, e] of adj[u]) {
      if (curr > e) continue;
      const next = (curr > s ? curr : s) + 1;
      if (next < best[v]) {
        best[v] = next;
        heap.push([next, v]);
      }
    }
  }
  return -1;
};
