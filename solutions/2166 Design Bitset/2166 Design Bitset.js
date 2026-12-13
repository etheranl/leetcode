/**
 * @desc see:https://leetcode.com/problems/design-bitset/description/
 */

/**
 * @param {number} size
 */
var Bitset = function(size) {
  this.bits = new Uint8Array(size);
  this.ones = 0;
  this.flipped = false;
};

/**
 * @param {number} idx
 * @return {void}
 */
Bitset.prototype.fix = function(idx) {
  if (this.flipped) {
    if (this.bits[idx] === 1) {
      this.bits[idx] = 0;
      this.ones++;
    }
  } else {
    if (this.bits[idx] === 0) {
      this.bits[idx] = 1;
      this.ones++;
    }
  }
};

/**
 * @param {number} idx
 * @return {void}
 */
Bitset.prototype.unfix = function(idx) {
  if (this.flipped) {
    if (this.bits[idx] === 0) {
      this.bits[idx] = 1;
      this.ones--;
    }
  } else {
    if (this.bits[idx] === 1) {
      this.bits[idx] = 0;
      this.ones--;
    }
  }
};

/**
 * @return {void}
 */
Bitset.prototype.flip = function() {
  this.flipped = !this.flipped;
  this.ones = this.bits.length - this.ones;
};

/**
 * @return {boolean}
 */
Bitset.prototype.all = function() {
  return this.ones === this.bits.length;
};

/**
 * @return {boolean}
 */
Bitset.prototype.one = function() {
  return this.ones > 0;
};

/**
 * @return {number}
 */
Bitset.prototype.count = function() {
  return this.ones;
};

/**
 * @return {string}
 */
Bitset.prototype.toString = function() {
  let result = '';
  for (let i = 0; i < this.bits.length; i++) {
    result += this.flipped ? 1 - this.bits[i] : this.bits[i];
  }
  return result;
};
