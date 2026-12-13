/**
 * @desc see:https://leetcode.com/problems/sum-of-weighted-modes-in-subarrays/description/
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

var modeWeight = function(nums, k) {
    const cnt = new Map();
    const pq = new Heap((a, b) => (a[0] !== b[0] ? b[0] - a[0] : a[1] - b[1]));

    for (let i = 0; i < k; i++) {
        const x = nums[i];
        const f = (cnt.get(x) || 0) + 1;
        cnt.set(x, f);
        pq.push([f, x]);
    }

    const getMode = () => {
        while (pq.peek()[0] !== (cnt.get(pq.peek()[1]) || 0)) {
            pq.pop();
        }
        const top = pq.peek();
        return top[0] * top[1];
    };

    let ans = getMode();
    for (let i = k; i < nums.length; i++) {
        const x = nums[i];
        const y = nums[i - k];
        if (x !== y) {
            const fx = (cnt.get(x) || 0) + 1;
            cnt.set(x, fx);
            pq.push([fx, x]);

            const fy = cnt.get(y) - 1;
            cnt.set(y, fy);
            if (fy > 0) pq.push([fy, y]);
        }
        ans += getMode();
    }
    return ans;
};
