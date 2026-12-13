/**
 * @desc see:https://leetcode.com/problems/counter/description/
 */

/**
 * @param {number} n
 * @return {Function} counter
 */
function createCounter(n) {
    let i = n;
    return function() {
        return i++;
    };
}
