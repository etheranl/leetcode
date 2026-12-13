/**
 * @desc see:https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} src1
 * @param {number} src2
 * @param {number} dest
 * @return {number}
 */
var minimumWeight = function(n, edges, src1, src2, dest) {
  const forwardGraph = Array.from({ length: n }, () => []);
  const reverseGraph = Array.from({ length: n }, () => []);

  for (const [from, to, weight] of edges) {
    forwardGraph[from].push([to, weight]);
    reverseGraph[to].push([from, weight]);
  }

  const distFromSrc1 = dijkstra(forwardGraph, src1);
  const distFromSrc2 = dijkstra(forwardGraph, src2);
  const distToDest = dijkstra(reverseGraph, dest);
  let minWeight = Infinity;
  for (let i = 0; i < n; i++) {
    if (distFromSrc1[i] !== Infinity && distFromSrc2[i] !== Infinity
        && distToDest[i] !== Infinity) {
      minWeight = Math.min(minWeight, distFromSrc1[i] + distFromSrc2[i] + distToDest[i]);
    }
  }

  return minWeight === Infinity ? -1 : minWeight;

  function dijkstra(graph, start) {
    const distances = new Array(n).fill(Infinity);
    distances[start] = 0;
    const pq = new _PQ((a, b) => a[0] - b[0]);
    pq.enqueue([0, start]);

    while (!pq.isEmpty()) {
      const [dist, node] = pq.dequeue();
      if (dist > distances[node]) continue;

      for (const [next, weight] of graph[node]) {
        if (distances[next] > dist + weight) {
          distances[next] = dist + weight;
          pq.enqueue([distances[next], next]);
        }
      }
    }

    return distances;
  }
};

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
