/**
 * @desc see:https://leetcode.com/problems/sliding-window-median/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var medianSlidingWindow = function (nums, k) {
  const small = new Heap((a, b) => b - a), large = new Heap((a, b) => a - b);
  const delayed = new Map(), result = [];
  let smallSize = 0, largeSize = 0;
  const prune = (heap) => {
    while (heap.size) {
      const top = heap.peek(), count = delayed.get(top);
      if (!count) break;
      delayed.set(top, count - 1);
      heap.pop();
    }
  };
  const balance = () => {
    if (smallSize > largeSize + 1) {
      large.push(small.pop());
      smallSize--;
      largeSize++;
      prune(small);
    } else if (smallSize < largeSize) {
      small.push(large.pop());
      smallSize++;
      largeSize--;
      prune(large);
    }
  };
  for (let i = 0; i < nums.length; i++) {
    if (!small.size || nums[i] <= small.peek()) {
      small.push(nums[i]);
      smallSize++;
    } else {
      large.push(nums[i]);
      largeSize++;
    }
    balance();
    if (i >= k) {
      const out = nums[i - k];
      delayed.set(out, (delayed.get(out) || 0) + 1);
      if (out <= small.peek()) {
        smallSize--;
        if (out === small.peek()) prune(small);
      } else {
        largeSize--;
        if (out === large.peek()) prune(large);
      }
      balance();
    }
    if (i >= k - 1) result.push(k % 2 ? small.peek() : (small.peek() + large.peek()) / 2);
  }
  return result;
};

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
