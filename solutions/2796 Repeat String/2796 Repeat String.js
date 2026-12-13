/**
 * @desc see:https://leetcode.com/problems/repeat-string/description/
 */

String.prototype.replicate = function (times) {
    return Array(times).fill(this).join('');
};
