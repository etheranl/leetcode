/**
 * @desc see:https://leetcode.com/problems/student-attendance-record-i/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var checkRecord = function (s) {
  return s.indexOf('A') === s.lastIndexOf('A') && !s.includes('LLL');
};
