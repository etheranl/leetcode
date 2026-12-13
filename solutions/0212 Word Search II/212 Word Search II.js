/**
 * @desc see:https://leetcode.com/problems/word-search-ii/description/
 */

/**
 * @param {character[][]} board
 * @param {string[]} words
 * @return {string[]}
 */
var findWords = function (board, words) {
  const root = { next: {}, word: null };
  for (const word of words) {
    let node = root;
    for (const ch of word) node = node.next[ch] || (node.next[ch] = { next: {}, word: null });
    node.word = word;
  }
  const m = board.length, n = board[0].length, result = [];
  const isLeaf = (node) => {
    for (const key in node.next) return false;
    return true;
  };
  const dfs = (r, c, parent) => {
    const ch = board[r][c], node = parent.next[ch];
    if (!node) return;
    if (node.word !== null) {
      result.push(node.word);
      node.word = null;
    }
    board[r][c] = '#';
    if (r > 0) dfs(r - 1, c, node);
    if (c > 0) dfs(r, c - 1, node);
    if (r < m - 1) dfs(r + 1, c, node);
    if (c < n - 1) dfs(r, c + 1, node);
    board[r][c] = ch;
    if (isLeaf(node)) delete parent.next[ch];
  };
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) dfs(r, c, root);
  return result;
};
