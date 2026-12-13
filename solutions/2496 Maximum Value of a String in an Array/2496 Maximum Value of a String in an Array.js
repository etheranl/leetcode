/**
 * @desc see:https://leetcode.com/problems/maximum-value-of-a-string-in-an-array/description/
 */

/**
 * @param {string[]} strs
 * @return {number}
 */
function maximumValue(strs) {
    const f = (s)=>Number.isNaN(Number(s)) ? s.length : Number(s);
    return Math.max(...strs.map(f));
}
