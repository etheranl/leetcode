/**
 * @desc see:https://leetcode.com/problems/implement-trie-prefix-tree/description/
 */

var Trie = function () {
  this.root = {};
};

/** 
 * @param {string} word
 * @return {void}
 */
Trie.prototype.insert = function (word) {
  let node = this.root;
  for (const ch of word) node = node[ch] || (node[ch] = {});
  node.end = true;
};

Trie.prototype.find = function (word) {
  let node = this.root;
  for (const ch of word) {
    node = node[ch];
    if (!node) return null;
  }
  return node;
};

/** 
 * @param {string} word
 * @return {boolean}
 */
Trie.prototype.search = function (word) {
  const node = this.find(word);
  return !!node && node.end === true;
};

/** 
 * @param {string} prefix
 * @return {boolean}
 */
Trie.prototype.startsWith = function (prefix) {
  return !!this.find(prefix);
};
