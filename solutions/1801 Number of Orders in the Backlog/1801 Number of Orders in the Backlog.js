/**
 * @desc see:https://leetcode.com/problems/number-of-orders-in-the-backlog/description/
 */

/**
 * @param {number[][]} orders
 * @return {number}
 */
var getNumberOfBacklogOrders = function(orders) {
  const MOD = 1e9 + 7;
  const buyOrders = new _PQ((a, b) => a - b);
  const sellOrders = new _PQ((a, b) => a - b);

  for (let [price, amount, type] of orders) {
    if (type === 0) {
      const order = { price: -price, amount, originalPrice: price, valueOf: () => -price };
      while (amount > 0 && !sellOrders.isEmpty() && sellOrders.front().price <= price) {
        const sellOrder = sellOrders.dequeue();
        const matchAmount = Math.min(amount, sellOrder.amount);
        amount -= matchAmount;
        sellOrder.amount -= matchAmount;
        if (sellOrder.amount > 0) sellOrders.enqueue(sellOrder);
      }
      if (amount > 0) buyOrders.enqueue({ ...order, amount });
    } else {
      const order = { price, amount, valueOf: () => price };
      while (amount > 0 && !buyOrders.isEmpty() && buyOrders.front().originalPrice >= price) {
        const buyOrder = buyOrders.dequeue();
        const matchAmount = Math.min(amount, buyOrder.amount);
        amount -= matchAmount;
        buyOrder.amount -= matchAmount;
        if (buyOrder.amount > 0) buyOrders.enqueue(buyOrder);
      }
      if (amount > 0) sellOrders.enqueue({ ...order, amount });
    }
  }

  let total = 0;
  while (!buyOrders.isEmpty()) {
    total = (total + buyOrders.dequeue().amount) % MOD;
  }
  while (!sellOrders.isEmpty()) {
    total = (total + sellOrders.dequeue().amount) % MOD;
  }

  return total;
};

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
