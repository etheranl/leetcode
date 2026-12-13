/**
 * @desc see:https://leetcode.com/problems/earliest-signal-activation-times/description/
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
 * @param {number[]} requiredSignals
 * @return {number[]}
 */
var earliestActivationTimes = function(n, edges, requiredSignals) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    adj[edges[i][0]].push([edges[i][1], edges[i][2]]);
  }
  const result = new Array(n).fill(-1);
  const req = Int32Array.from(requiredSignals);
  req[0] = 1;
  const minHeap = new Heap((a, b) => a[0] - b[0]);
  minHeap.push([0, 0]);

  while (minHeap.size > 0) {
    const [t, u] = minHeap.pop();
    if (--req[u] !== 0) continue;
    result[u] = t;
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      minHeap.push([t + nbrs[i][1], nbrs[i][0]]);
    }
  }
  return result;
};
