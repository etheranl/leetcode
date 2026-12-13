/**
 * @desc see:https://leetcode.com/problems/maximize-sum-of-at-most-k-distinct-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function maxKDistinct(nums, k) {
    nums.sort((a, b)=>a - b);
    const ans = [];
    const n = nums.length;
    for(let i = n - 1; ~i; --i){
        if (i + 1 < n && nums[i] === nums[i + 1]) {
            continue;
        }
        ans.push(nums[i]);
        if (--k === 0) {
            break;
        }
    }
    return ans;
}
