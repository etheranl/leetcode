/**
 * @desc see:https://leetcode.com/problems/minimize-the-maximum-edge-weight-of-graph/description/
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
 * @param {number} threshold
 * @return {number}
 */
var minMaxWeight = function(n, edges, threshold) {
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v, w] of edges) {
        adj[v].push([u, w]);
    }
    const visited = new Uint8Array(n);
    const heap = new Heap((a, b) => a[0] - b[0]);
    heap.push([0, 0]);
    let count = 0;
    let ans = 0;
    while (heap.size > 0) {
        const [w, u] = heap.pop();
        if (visited[u]) continue;
        visited[u] = 1;
        if (w > ans) ans = w;
        count++;
        if (count === n) return ans;
        for (const [v, nw] of adj[u]) {
            if (!visited[v]) {
                heap.push([nw, v]);
            }
        }
    }
    return -1;
};
