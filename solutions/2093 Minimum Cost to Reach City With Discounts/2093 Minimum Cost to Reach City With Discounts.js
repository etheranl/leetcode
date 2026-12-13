/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-reach-city-with-discounts/description/
 */

/**
 * @param {number} n
 * @param {number[][]} highways
 * @param {number} discounts
 * @return {number}
 */
var minimumCost = function(n, highways, discounts) {
  const graph = Array.from({ length: n }, () => []);

  for (const [a, b, c] of highways) {
    graph[a].push([b, c]);
    graph[b].push([a, c]);
  }

  const pq = new _PQ((a, b) => a[0] - b[0]);
  pq.enqueue([0, 0, 0]);
  const visited = Array.from({ length: n }, () => new Array(discounts + 1).fill(Infinity));
  visited[0][0] = 0;

  while (!pq.isEmpty()) {
    const [cost, city, discountUsed] = pq.dequeue();

    if (city === n - 1) return cost;

    for (const [nextCity, weight] of graph[city]) {
      if (cost + weight < visited[nextCity][discountUsed]) {
        pq.enqueue([cost + weight, nextCity, discountUsed]);
        visited[nextCity][discountUsed] = cost + weight;
      }

      if (discountUsed < discounts
          && cost + Math.floor(weight / 2) < visited[nextCity][discountUsed + 1]) {
        pq.enqueue([cost + Math.floor(weight / 2), nextCity, discountUsed + 1]);
        visited[nextCity][discountUsed + 1] = cost + Math.floor(weight / 2);
      }
    }
  }

  return -1;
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
