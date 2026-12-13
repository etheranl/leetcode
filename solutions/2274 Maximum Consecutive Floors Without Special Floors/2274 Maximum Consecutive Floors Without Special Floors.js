/**
 * @desc see:https://leetcode.com/problems/maximum-consecutive-floors-without-special-floors/description/
 */

/**
 * @param {number} bottom
 * @param {number} top
 * @param {number[]} special
 * @return {number}
 */
function maxConsecutive(bottom, top, special) {
    special.sort((a, b)=>a - b);
    const n = special.length;
    let ans = Math.max(special[0] - bottom, top - special[n - 1]);
    for(let i = 1; i < n; ++i){
        ans = Math.max(ans, special[i] - special[i - 1] - 1);
    }
    return ans;
}
