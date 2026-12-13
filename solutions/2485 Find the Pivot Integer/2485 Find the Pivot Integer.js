/**
 * @desc see:https://leetcode.com/problems/find-the-pivot-integer/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function pivotInteger(n) {
    for(let x = 1; x <= n; ++x){
        if ((1 + x) * x === (x + n) * (n - x + 1)) {
            return x;
        }
    }
    return -1;
}
