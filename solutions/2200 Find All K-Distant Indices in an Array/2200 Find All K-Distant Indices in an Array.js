/**
 * @desc see:https://leetcode.com/problems/find-all-k-distant-indices-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} key
 * @param {number} k
 * @return {number[]}
 */
function findKDistantIndices(nums, key, k) {
    const n = nums.length;
    const ans = [];
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            if (Math.abs(i - j) <= k && nums[j] === key) {
                ans.push(i);
                break;
            }
        }
    }
    return ans;
}
