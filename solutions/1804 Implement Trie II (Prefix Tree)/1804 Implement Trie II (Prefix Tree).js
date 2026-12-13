/**
 * @desc see:https://leetcode.com/problems/implement-trie-ii-prefix-tree/description/
 */

var Trie = function() {
  this.root = { children: {}, wordCount: 0, prefixCount: 0 };
};

/**
 * @param {string} word
 * @return {void}
 */
Trie.prototype.insert = function(word) {
  let currentNode = this.root;
  for (const char of word) {
    if (!currentNode.children[char]) {
      currentNode.children[char] = { children: {}, wordCount: 0, prefixCount: 0 };
    }
    currentNode = currentNode.children[char];
    currentNode.prefixCount++;
  }
  currentNode.wordCount++;
};

/**
 * @param {string} word
 * @return {number}
 */
Trie.prototype.countWordsEqualTo = function(word) {
  let currentNode = this.root;
  for (const char of word) {
    if (!currentNode.children[char]) {
      return 0;
    }
    currentNode = currentNode.children[char];
  }
  return currentNode.wordCount;
};

/**
 * @param {string} prefix
 * @return {number}
 */
Trie.prototype.countWordsStartingWith = function(prefix) {
  let currentNode = this.root;
  for (const char of prefix) {
    if (!currentNode.children[char]) {
      return 0;
    }
    currentNode = currentNode.children[char];
  }
  return currentNode.prefixCount;
};

/**
 * @param {string} word
 * @return {void}
 */
Trie.prototype.erase = function(word) {
  let currentNode = this.root;
  for (const char of word) {
    currentNode = currentNode.children[char];
    currentNode.prefixCount--;
  }
  currentNode.wordCount--;
};
