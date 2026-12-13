/**
 * @desc see:https://leetcode.com/problems/count-monobit-integers/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function countMonobit(n) {
    let ans = 1;
    for(let i = 1, x = 1; x <= n; ++i){
        ++ans;
        x += 1 << i;
    }
    return ans;
}
