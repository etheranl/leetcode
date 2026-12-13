/**
 * @desc see:https://leetcode.com/problems/find-median-from-data-stream/description/
 */

var MedianFinder = function () {
  this.low = new Heap((a, b) => b - a);
  this.high = new Heap((a, b) => a - b);
};

/** 
 * @param {number} num
 * @return {void}
 */
MedianFinder.prototype.addNum = function (num) {
  this.low.push(num);
  this.high.push(this.low.pop());
  if (this.high.size > this.low.size) this.low.push(this.high.pop());
};

/**
 * @return {number}
 */
MedianFinder.prototype.findMedian = function () {
  return this.low.size > this.high.size ? this.low.peek() : (this.low.peek() + this.high.peek()) / 2;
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
