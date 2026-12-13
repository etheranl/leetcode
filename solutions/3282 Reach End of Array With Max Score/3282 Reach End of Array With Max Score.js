/**
 * @desc see:https://leetcode.com/problems/reach-end-of-array-with-max-score/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function findMaximumScore(nums) {
    let [ans, mx] = [
        0,
        0
    ];
    for (const x of nums.slice(0, -1)){
        mx = Math.max(mx, x);
        ans += mx;
    }
    return ans;
}
