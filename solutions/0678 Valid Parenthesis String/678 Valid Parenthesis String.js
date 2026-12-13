/**
 * @desc see:https://leetcode.com/problems/valid-parenthesis-string/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var checkValidString = function (s) {
    let x = 0;
    for (const c of s) {
        if (c === '(' || c === '*') {
            ++x;
        } else if (x) {
            --x;
        } else {
            return false;
        }
    }
    x = 0;
    for (let i = s.length - 1; i >= 0; --i) {
        const c = s[i];
        if (c === ')' || c === '*') {
            ++x;
        } else if (x) {
            --x;
        } else {
            return false;
        }
    }
    return true;
};
