/**
 * @desc see:https://leetcode.com/problems/pascals-triangle-ii/description/
 */

/**
 * @param {number} rowIndex
 * @return {number[]}
 */
var getRow = function (rowIndex) {
  const row = [1];
  for (let i = 1; i <= rowIndex; i++) row.push(row[i - 1] * (rowIndex - i + 1) / i);
  return row;
};
