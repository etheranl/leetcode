/**
 * @desc see:https://leetcode.com/problems/alphabet-board-path/description/
 */

/**
 * @param {string} target
 * @return {string}
 */
var alphabetBoardPath = function(target) {
  let path = '';
  let row = 0;
  let col = 0;

  for (const char of target) {
    const code = char.charCodeAt(0) - 97;
    const targetRow = Math.floor(code / 5);
    const targetCol = code % 5;

    while (row > targetRow) path += 'U', row--;
    while (col > targetCol) path += 'L', col--;
    while (row < targetRow) path += 'D', row++;
    while (col < targetCol) path += 'R', col++;

    path += '!';
  }

  return path;
};
