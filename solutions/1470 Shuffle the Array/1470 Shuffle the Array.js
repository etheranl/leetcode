/**
 * @desc see:https://leetcode.com/problems/shuffle-the-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} n
 * @return {number[]}
 */
function shuffle(nums, n) {
    const ans = [];
    for(let i = 0; i < n; ++i){
        ans.push(nums[i], nums[i + n]);
    }
    return ans;
}
