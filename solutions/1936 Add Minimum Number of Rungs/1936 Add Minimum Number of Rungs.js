/**
 * @desc see:https://leetcode.com/problems/add-minimum-number-of-rungs/description/
 */

/**
 * @param {number[]} rungs
 * @param {number} dist
 * @return {number}
 */
function addRungs(rungs, dist) {
    let ans = 0;
    let prev = 0;
    for (const x of rungs){
        ans += (x - prev - 1) / dist | 0;
        prev = x;
    }
    return ans;
}
