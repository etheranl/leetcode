/**
 * @desc see:https://leetcode.com/problems/maximize-the-total-height-of-unique-towers/description/
 */

/**
 * @param {number[]} maximumHeight
 * @return {number}
 */
function maximumTotalSum(maximumHeight) {
    maximumHeight.sort((a, b)=>a - b).reverse();
    let ans = 0;
    let mx = Infinity;
    for (let x of maximumHeight){
        x = Math.min(x, mx - 1);
        if (x <= 0) {
            return -1;
        }
        ans += x;
        mx = x;
    }
    return ans;
}
