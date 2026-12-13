/**
 * @desc see:https://leetcode.com/problems/count-elements-with-at-least-k-greater-values/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function countElements(nums, k) {
    const n = nums.length;
    if (k === 0) {
        return n;
    }
    nums.sort((a, b)=>a - b);
    let ans = 0;
    for(let i = 0; i < n - k; ++i){
        if (nums[n - k] > nums[i]) {
            ++ans;
        }
    }
    return ans;
}
