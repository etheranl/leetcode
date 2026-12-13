/**
 * @desc see:https://leetcode.com/problems/longest-uploaded-prefix/description/
 */

/**
 * @param {number} n
 */
var LUPrefix = function(n) {
  this.uploaded = new Uint8Array(n + 2);
  this.prefix = 0;
};

/** 
 * @param {number} video
 * @return {void}
 */
LUPrefix.prototype.upload = function(video) {
  this.uploaded[video] = 1;
  while (this.uploaded[this.prefix + 1]) {
    this.prefix++;
  }
};

/**
 * @return {number}
 */
LUPrefix.prototype.longest = function() {
  return this.prefix;
};
