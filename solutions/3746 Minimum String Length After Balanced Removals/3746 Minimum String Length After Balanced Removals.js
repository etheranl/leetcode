/**
 * @desc see:https://leetcode.com/problems/minimum-string-length-after-balanced-removals/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minLengthAfterRemovals(s) {
    let a = 0;
    for (const c of s){
        if (c === 'a') {
            ++a;
        }
    }
    const b = s.length - a;
    return Math.abs(a - b);
}
