/**
 * @desc see:https://leetcode.com/problems/excel-sheet-column-title/description/
 */

/**
 * @param {number} columnNumber
 * @return {string}
 */
var convertToTitle = function (columnNumber) {
  let title = '';
  while (columnNumber > 0) {
    columnNumber--;
    title = String.fromCharCode(65 + (columnNumber % 26)) + title;
    columnNumber = Math.floor(columnNumber / 26);
  }
  return title;
};
