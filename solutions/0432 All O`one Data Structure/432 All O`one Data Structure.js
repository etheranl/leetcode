/**
 * @desc see:https://leetcode.com/problems/all-oone-data-structure/description/
 */

var AllOne = function () {
  this.head = { count: 0, keys: new Set(), prev: null, next: null };
  this.tail = { count: Infinity, keys: new Set(), prev: this.head, next: null };
  this.head.next = this.tail;
  this.buckets = new Map();
};

AllOne.prototype.leave = function (key, bucket) {
  if (bucket === this.head) return;
  bucket.keys.delete(key);
  if (bucket.keys.size === 0) {
    bucket.prev.next = bucket.next;
    bucket.next.prev = bucket.prev;
  }
};

/** 
 * @param {string} key
 * @return {void}
 */
AllOne.prototype.inc = function (key) {
  const cur = this.buckets.get(key) || this.head;
  let next = cur.next;
  if (next.count !== cur.count + 1) {
    next = { count: cur.count + 1, keys: new Set(), prev: cur, next: cur.next };
    cur.next.prev = next;
    cur.next = next;
  }
  next.keys.add(key);
  this.buckets.set(key, next);
  this.leave(key, cur);
};

/** 
 * @param {string} key
 * @return {void}
 */
AllOne.prototype.dec = function (key) {
  const cur = this.buckets.get(key);
  if (cur.count === 1) this.buckets.delete(key);
  else {
    let prev = cur.prev;
    if (prev.count !== cur.count - 1) {
      prev = { count: cur.count - 1, keys: new Set(), prev: cur.prev, next: cur };
      cur.prev.next = prev;
      cur.prev = prev;
    }
    prev.keys.add(key);
    this.buckets.set(key, prev);
  }
  this.leave(key, cur);
};

/**
 * @return {string}
 */
AllOne.prototype.getMaxKey = function () {
  return this.tail.prev === this.head ? '' : this.tail.prev.keys.values().next().value;
};

/**
 * @return {string}
 */
AllOne.prototype.getMinKey = function () {
  return this.head.next === this.tail ? '' : this.head.next.keys.values().next().value;
};
