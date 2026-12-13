/**
 * @desc see:https://leetcode.com/problems/lfu-cache/description/
 */

/**
 * @param {number} capacity
 */
var LFUCache = function (capacity) {
  this.capacity = capacity;
  this.values = new Map();
  this.freq = new Map();
  this.groups = new Map();
  this.minFreq = 0;
};

LFUCache.prototype.touch = function (key) {
  const f = this.freq.get(key), group = this.groups.get(f);
  group.delete(key);
  if (group.size === 0) {
    this.groups.delete(f);
    if (this.minFreq === f) this.minFreq++;
  }
  this.freq.set(key, f + 1);
  if (!this.groups.has(f + 1)) this.groups.set(f + 1, new Set());
  this.groups.get(f + 1).add(key);
};

/** 
 * @param {number} key
 * @return {number}
 */
LFUCache.prototype.get = function (key) {
  if (!this.values.has(key)) return -1;
  this.touch(key);
  return this.values.get(key);
};

/** 
 * @param {number} key 
 * @param {number} value
 * @return {void}
 */
LFUCache.prototype.put = function (key, value) {
  if (this.values.has(key)) {
    this.values.set(key, value);
    this.touch(key);
    return;
  }
  if (this.values.size >= this.capacity) {
    const group = this.groups.get(this.minFreq), evict = group.values().next().value;
    group.delete(evict);
    if (group.size === 0) this.groups.delete(this.minFreq);
    this.values.delete(evict);
    this.freq.delete(evict);
  }
  this.values.set(key, value);
  this.freq.set(key, 1);
  if (!this.groups.has(1)) this.groups.set(1, new Set());
  this.groups.get(1).add(key);
  this.minFreq = 1;
};
