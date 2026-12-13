/**
 * @desc see:https://leetcode.com/problems/design-auction-system/description/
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
var AuctionSystem = function() {
  this.items = new Map();
};

/** 
 * @param {number} userId 
 * @param {number} itemId 
 * @param {number} bidAmount
 * @return {void}
 */
AuctionSystem.prototype.addBid = function(userId, itemId, bidAmount) {
  let entry = this.items.get(itemId);
  if (!entry) {
    entry = {
      bids: new Map(),
      heap: new Heap((a, b) => (a[0] !== b[0] ? b[0] - a[0] : b[1] - a[1])),
    };
    this.items.set(itemId, entry);
  }
  entry.bids.set(userId, bidAmount);
  entry.heap.push([bidAmount, userId]);
};

/** 
 * @param {number} userId 
 * @param {number} itemId 
 * @param {number} newAmount
 * @return {void}
 */
AuctionSystem.prototype.updateBid = function(userId, itemId, newAmount) {
  const entry = this.items.get(itemId);
  entry.bids.set(userId, newAmount);
  entry.heap.push([newAmount, userId]);
};

/** 
 * @param {number} userId 
 * @param {number} itemId
 * @return {void}
 */
AuctionSystem.prototype.removeBid = function(userId, itemId) {
  const entry = this.items.get(itemId);
  entry.bids.delete(userId);
};

/** 
 * @param {number} itemId
 * @return {number}
 */
AuctionSystem.prototype.getHighestBidder = function(itemId) {
  const entry = this.items.get(itemId);
  if (!entry) return -1;
  const { bids, heap } = entry;
  while (heap.size > 0) {
    const [amount, userId] = heap.peek();
    if (bids.get(userId) === amount) {
      return userId;
    }
    heap.pop();
  }
  return -1;
};
