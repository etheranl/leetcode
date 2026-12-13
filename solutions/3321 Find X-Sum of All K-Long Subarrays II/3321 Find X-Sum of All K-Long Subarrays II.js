/**
 * @desc see:https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-ii/description/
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
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
var findXSum = function(nums, k, x) {
  const n = nums.length;
  const topHeap = new Heap((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  const restHeap = new Heap((a, b) => (a[0] !== b[0] ? b[0] - a[0] : b[1] - a[1]));

  const cnt = new Map();
  const inTop = new Map();
  const ver = new Map();
  let tick = 0;
  let topSize = 0;
  let topSum = 0;

  function pruneTop() {
    while (topHeap.size > 0) {
      const e = topHeap.peek();
      if (e[2] !== ver.get(e[1]) || !inTop.get(e[1])) {
        topHeap.pop();
      } else {
        break;
      }
    }
  }

  function pruneRest() {
    while (restHeap.size > 0) {
      const e = restHeap.peek();
      if (e[2] !== ver.get(e[1]) || inTop.get(e[1])) {
        restHeap.pop();
      } else {
        break;
      }
    }
  }

  function update(v, delta) {
    const oldFreq = cnt.get(v) || 0;
    const newFreq = oldFreq + delta;
    if (inTop.get(v)) {
      topSum -= oldFreq * v;
      topSize--;
      inTop.set(v, false);
    }
    cnt.set(v, newFreq);
    const id = ++tick;
    ver.set(v, id);
    if (newFreq > 0) {
      restHeap.push([newFreq, v, id]);
    }
  }

  function balance() {
    while (topSize < x) {
      pruneRest();
      if (restHeap.size === 0) break;
      const [rf, rv] = restHeap.pop();
      const id = ++tick;
      ver.set(rv, id);
      inTop.set(rv, true);
      topSize++;
      topSum += rf * rv;
      topHeap.push([rf, rv, id]);
    }
    while (true) {
      pruneTop();
      pruneRest();
      if (topHeap.size === 0 || restHeap.size === 0) break;
      const [tf, tv] = topHeap.peek();
      const [rf, rv] = restHeap.peek();
      if (rf > tf || (rf === tf && rv > tv)) {
        topHeap.pop();
        restHeap.pop();
        const idT = ++tick;
        ver.set(tv, idT);
        inTop.set(tv, false);
        topSum -= tf * tv;
        restHeap.push([tf, tv, idT]);

        const idR = ++tick;
        ver.set(rv, idR);
        inTop.set(rv, true);
        topSum += rf * rv;
        topHeap.push([rf, rv, idR]);
      } else {
        break;
      }
    }
  }

  const ans = new Array(n - k + 1);
  for (let i = 0; i < n; i++) {
    update(nums[i], 1);
    const j = i - k + 1;
    if (j < 0) continue;
    balance();
    ans[j] = topSum;
    update(nums[j], -1);
  }
  return ans;
};
