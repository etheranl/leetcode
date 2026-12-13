/**
 * @desc see:https://leetcode.com/problems/the-two-sneaky-numbers-of-digitville/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function getSneakyNumbers(nums) {
    const ans = [];
    const cnt = Array(100).fill(0);
    for (const x of nums){
        if (++cnt[x] > 1) {
            ans.push(x);
        }
    }
    return ans;
}
