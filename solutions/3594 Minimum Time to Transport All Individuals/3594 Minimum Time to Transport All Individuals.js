/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-transport-all-individuals/description/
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
 * @param {number} k
 * @param {number} m
 * @param {number[]} time
 * @param {number[]} mul
 * @return {number}
 */
var minTime = function(n, k, m, time, mul) {
  if (k === 1 && n > 1) return -1;
  const size = 1 << n;
  const fullMask = size - 1;
  const popcount = new Uint8Array(size);
  const maxTime = new Int32Array(size);
  for (let mask = 1; mask < size; mask++) {
    const lb = mask & -mask;
    const prev = mask ^ lb;
    const idx = 31 - Math.clz32(lb);
    popcount[mask] = popcount[prev] + 1;
    maxTime[mask] = time[idx] > maxTime[prev] ? time[idx] : maxTime[prev];
  }

  const dist = new Float64Array(2 * m * size);
  dist.fill(Infinity);
  const startState = fullMask;
  dist[startState] = 0;

  const heap = new Heap((a, b) => a[0] - b[0]);
  heap.push([0, startState]);

  const update = (d, nr, s, mask, submask) => {
    const t = maxTime[submask] * mul[s];
    const ns = (s + Math.floor(t)) % m;
    const nmask = mask ^ submask;
    const nd = d + t;
    const nstate = ((nr * m + ns) << n) | nmask;
    if (nd < dist[nstate]) {
      dist[nstate] = nd;
      heap.push([nd, nstate]);
    }
  };

  while (heap.size) {
    const [d, state] = heap.pop();
    if (d !== dist[state]) continue;
    const mask = state & fullMask;
    if (mask === 0) return d;
    const rem = state >> n;
    const r = rem >= m ? 1 : 0;
    const s = r === 0 ? rem : rem - m;
    if (r === 0) {
      for (let sub = mask; sub > 0; sub = (sub - 1) & mask) {
        if (popcount[sub] <= k) {
          update(d, 1, s, mask, sub);
        }
      }
    } else {
      for (let i = 0; i < n; i++) {
        const bit = 1 << i;
        if (!(mask & bit)) {
          update(d, 0, s, mask, bit);
        }
      }
    }
  }
  return -1;
};
