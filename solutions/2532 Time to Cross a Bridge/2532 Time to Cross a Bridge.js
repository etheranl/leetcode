/**
 * @desc see:https://leetcode.com/problems/time-to-cross-a-bridge/description/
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
 * @param {number[][]} time
 * @return {number}
 */
var findCrossingTime = function(n, k, time) {
  const workers = time.map((t, i) => [t[0], t[1], t[2], t[3], i]);
  workers.sort((a, b) => {
    const sa = a[0] + a[2];
    const sb = b[0] + b[2];
    return sa === sb ? a[4] - b[4] : sa - sb;
  });

  const waitLeft = new Heap((a, b) => b - a);
  const waitRight = new Heap((a, b) => b - a);
  const workLeft = new Heap((a, b) => a[0] - b[0]);
  const workRight = new Heap((a, b) => a[0] - b[0]);

  for (let i = 0; i < k; i++) waitLeft.push(i);

  let cur = 0;
  let remaining = n;
  while (true) {
    while (workLeft.size && workLeft.peek()[0] <= cur) {
      waitLeft.push(workLeft.pop()[1]);
    }
    while (workRight.size && workRight.peek()[0] <= cur) {
      waitRight.push(workRight.pop()[1]);
    }
    const leftToGo = remaining > 0 && waitLeft.size > 0;
    const rightToGo = waitRight.size > 0;
    if (!leftToGo && !rightToGo) {
      let nxt = Infinity;
      if (remaining > 0 && workLeft.size) nxt = Math.min(nxt, workLeft.peek()[0]);
      if (workRight.size) nxt = Math.min(nxt, workRight.peek()[0]);
      cur = nxt;
      continue;
    }
    if (rightToGo) {
      const i = waitRight.pop();
      cur += workers[i][2];
      if (remaining === 0 && waitRight.size === 0 && workRight.size === 0) {
        return cur;
      }
      if (remaining > 0) {
        workLeft.push([cur + workers[i][3], i]);
      }
    } else {
      const i = waitLeft.pop();
      cur += workers[i][0];
      remaining--;
      workRight.push([cur + workers[i][1], i]);
    }
  }
};
