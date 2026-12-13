/**
 * @desc see:https://leetcode.com/problems/design-add-and-search-words-data-structure/description/
 */

var WordDictionary = function () {
  this.root = {};
};

/** 
 * @param {string} word
 * @return {void}
 */
WordDictionary.prototype.addWord = function (word) {
  let node = this.root;
  for (const ch of word) node = node[ch] || (node[ch] = {});
  node.end = true;
};

/** 
 * @param {string} word
 * @return {boolean}
 */
WordDictionary.prototype.search = function (word) {
  const match = (node, i) => {
    if (i === word.length) return node.end === true;
    if (word[i] !== '.') return !!node[word[i]] && match(node[word[i]], i + 1);
    for (const key in node) if (key !== 'end' && match(node[key], i + 1)) return true;
    return false;
  };
  return match(this.root, 0);
};
