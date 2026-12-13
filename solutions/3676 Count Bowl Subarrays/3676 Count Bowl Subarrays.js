/**
 * @desc see:https://leetcode.com/problems/count-bowl-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var bowlSubarrays = function(nums) {
    let ans = 0;
    const stk = [];
    for (let i = 0; i < nums.length; i++) {
        while (stk.length > 0 && nums[stk[stk.length - 1]] < nums[i]) {
            stk.pop();
            if (stk.length > 0) ans++;
        }
        stk.push(i);
    }
    return ans;
};
