/**
 * @desc see:https://leetcode.com/problems/digit-operations-to-make-two-integers-equal/description/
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
 * @param {number} m
 * @return {number}
 */
var minOperations = function(n, m) {
  const MAX = 10000;
  const isPrime = new Uint8Array(MAX);
  isPrime.fill(1, 2);
  for (let i = 2; i * i < MAX; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j < MAX; j += i) {
        isPrime[j] = 0;
      }
    }
  }

  if (isPrime[n] || isPrime[m]) return -1;
  if (n === m) return n;

  let len = 1;
  for (let t = n; t >= 10; t = Math.floor(t / 10)) len++;
  const pow10 = [1, 10, 100, 1000];

  const INF = 1e9;
  const dist = new Int32Array(MAX).fill(INF);
  dist[n] = n;
  const heap = new Heap((a, b) => a[0] - b[0]);
  heap.push([n, n]);

  while (heap.size > 0) {
    const [cost, cur] = heap.pop();
    if (cost > dist[cur]) continue;
    if (cur === m) return cost;

    for (let k = 0; k < len; k++) {
      const p = pow10[k];
      const d = Math.floor(cur / p) % 10;
      if (d < 9) {
        const next = cur + p;
        if (!isPrime[next] && cost + next < dist[next]) {
          dist[next] = cost + next;
          heap.push([cost + next, next]);
        }
      }
      if (d > 0 && !(k === len - 1 && d === 1)) {
        const next = cur - p;
        if (!isPrime[next] && cost + next < dist[next]) {
          dist[next] = cost + next;
          heap.push([cost + next, next]);
        }
      }
    }
  }
  return -1;
};
