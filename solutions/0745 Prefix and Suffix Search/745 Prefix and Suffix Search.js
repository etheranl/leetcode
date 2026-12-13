/**
 * @desc see:https://leetcode.com/problems/prefix-and-suffix-search/description/
 */

/**
 * @param {string[]} words
 */
var WordFilter = function(words) {
  this.map = new Map();

  for (let i = 0; i < words.length; i++) {
    let prefix = '';

    for (let j = 0; j <= words[i].length; j++) {
      let suffix = '';

      for (let k = 0; k <= words[i].length; k++) {
        suffix = words[i].slice(k);
        this.map.set(prefix + '#' + suffix, i);
      }

      prefix += words[i][j];
    }
  }
};

/**
 * @param {string} pref
 * @param {string} suff
 * @return {number}
 */
WordFilter.prototype.f = function(pref, suff) {
  const target = `${pref}#${suff}`;
  return this.map.has(target) ? this.map.get(target) : -1;
};
