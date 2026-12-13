/**
 * @desc see:https://leetcode.com/problems/maximize-count-of-distinct-primes-after-split/description/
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
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var maximumCount = function(nums, queries) {
  const n = nums.length;
  let maxVal = 2;
  for (let i = 0; i < n; i++) {
    if (nums[i] > maxVal) maxVal = nums[i];
  }
  for (let i = 0; i < queries.length; i++) {
    if (queries[i][1] > maxVal) maxVal = queries[i][1];
  }

  const isPrime = new Uint8Array(maxVal + 1).fill(1);
  isPrime[0] = 0;
  isPrime[1] = 0;
  for (let i = 2; i * i <= maxVal; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= maxVal; j += i) isPrime[j] = 0;
    }
  }

  const N = n - 1;
  const base = N > 1 ? 1 << (32 - Math.clz32(N - 1)) : 1;
  const tree = new Int32Array(base * 2);
  const lazy = new Int32Array(base);

  const apply = (x, delta) => {
    tree[x] += delta;
    if (x < base) lazy[x] += delta;
  };

  const pull = (x) => {
    while (x > 1) {
      x >>= 1;
      const mx = tree[x << 1] > tree[(x << 1) | 1] ? tree[x << 1] : tree[(x << 1) | 1];
      tree[x] = mx + lazy[x];
    }
  };

  const rangeAdd = (l, r, delta) => {
    let L = l + base;
    let R = r + base;
    const L0 = L;
    const R0 = R;
    while (L <= R) {
      if (L & 1) apply(L++, delta);
      if ((R & 1) === 0) apply(R--, delta);
      L >>= 1;
      R >>= 1;
    }
    pull(L0);
    pull(R0);
  };

  const a = Int32Array.from(nums);
  const cnt = new Map();
  const minHeaps = new Map();
  const maxHeaps = new Map();
  const curL = new Map();
  const curR = new Map();
  let distinctPrimes = 0;

  const ensurePrime = (p) => {
    if (!minHeaps.has(p)) {
      minHeaps.set(p, new Heap((x, y) => x - y));
      maxHeaps.set(p, new Heap((x, y) => y - x));
      cnt.set(p, 0);
      curL.set(p, -1);
      curR.set(p, -1);
    }
  };

  const syncPrime = (p) => {
    const c = cnt.get(p) || 0;
    let newL = -1;
    let newR = -1;
    if (c >= 2) {
      const minH = minHeaps.get(p);
      const maxH = maxHeaps.get(p);
      while (a[minH.peek()] !== p) minH.pop();
      while (a[maxH.peek()] !== p) maxH.pop();
      newL = minH.peek();
      newR = maxH.peek();
    }
    const oldL = curL.get(p);
    const oldR = curR.get(p);
    if (newL !== oldL || newR !== oldR) {
      if (oldL !== -1) rangeAdd(oldL, oldR - 1, -1);
      if (newL !== -1) rangeAdd(newL, newR - 1, 1);
      curL.set(p, newL);
      curR.set(p, newR);
    }
  };

  for (let i = 0; i < n; i++) {
    const x = a[i];
    if (isPrime[x]) {
      ensurePrime(x);
      const c = cnt.get(x);
      if (c === 0) distinctPrimes++;
      cnt.set(x, c + 1);
      minHeaps.get(x).push(i);
      maxHeaps.get(x).push(i);
    }
  }
  for (const p of cnt.keys()) syncPrime(p);

  const res = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const idx = queries[i][0];
    const newVal = queries[i][1];
    const oldVal = a[idx];
    if (oldVal !== newVal) {
      a[idx] = newVal;
      if (isPrime[oldVal]) {
        const c = cnt.get(oldVal) - 1;
        cnt.set(oldVal, c);
        if (c === 0) distinctPrimes--;
        syncPrime(oldVal);
      }
      if (isPrime[newVal]) {
        ensurePrime(newVal);
        const c = cnt.get(newVal);
        if (c === 0) distinctPrimes++;
        cnt.set(newVal, c + 1);
        minHeaps.get(newVal).push(idx);
        maxHeaps.get(newVal).push(idx);
        syncPrime(newVal);
      }
    }
    res[i] = distinctPrimes + tree[1];
  }
  return res;
};
