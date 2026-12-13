/**
 * @desc see:https://leetcode.com/problems/find-the-score-of-all-prefixes-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function findPrefixScore(nums) {
    const n = nums.length;
    const ans = new Array(n);
    let mx = 0;
    for(let i = 0; i < n; ++i){
        mx = Math.max(mx, nums[i]);
        ans[i] = nums[i] + mx + (i === 0 ? 0 : ans[i - 1]);
    }
    return ans;
}
