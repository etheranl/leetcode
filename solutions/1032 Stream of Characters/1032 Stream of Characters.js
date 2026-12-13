/**
 * @desc see:https://leetcode.com/problems/stream-of-characters/description/
 */

/**
 * @param {string[]} words
 */
var StreamChecker = function(words) {
  this.trie = {};
  this.stream = [];

  words.forEach(word => buildTrie(word, this.trie));

  function buildTrie(word, trie) {
    let node = trie;
    for (let i = word.length - 1; i >= 0; i--) {
      const char = word[i];
      node[char] = node[char] || {};
      node = node[char];
    }
    node.isEnd = true;
  }
};

/**
 * @param {character} letter
 * @return {boolean}
 */
StreamChecker.prototype.query = function(letter) {
  this.stream.push(letter);
  let node = this.trie;

  for (let i = this.stream.length - 1; i >= 0; i--) {
    const char = this.stream[i];
    if (!node[char]) return false;
    node = node[char];
    if (node.isEnd) return true;
  }

  return false;
};
