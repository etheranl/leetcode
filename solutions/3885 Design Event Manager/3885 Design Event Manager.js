/**
 * @desc see:https://leetcode.com/problems/design-event-manager/description/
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
 * @param {number[][]} events
 */
var EventManager = function(events) {
  this.active = new Map();
  this.heap = new Heap((a, b) => (a[0] !== b[0] ? b[0] - a[0] : a[1] - b[1]));
  for (const [id, priority] of events) {
    this.active.set(id, priority);
    this.heap.push([priority, id]);
  }
};

/** 
 * @param {number} eventId 
 * @param {number} newPriority
 * @return {void}
 */
EventManager.prototype.updatePriority = function(eventId, newPriority) {
  this.active.set(eventId, newPriority);
  this.heap.push([newPriority, eventId]);
};

/**
 * @return {number}
 */
EventManager.prototype.pollHighest = function() {
  while (this.heap.size > 0) {
    const [priority, id] = this.heap.pop();
    if (this.active.get(id) === priority) {
      this.active.delete(id);
      return id;
    }
  }
  return -1;
};
