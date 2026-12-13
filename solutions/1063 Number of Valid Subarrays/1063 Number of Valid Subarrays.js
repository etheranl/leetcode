/**
 * @desc see:https://leetcode.com/problems/number-of-valid-subarrays/description/
 */

function validSubarrays(nums) {
    const n = nums.length;
    const right = Array(n).fill(n);
    const stk = [];
    for(let i = n - 1; ~i; --i){
        while(stk.length && nums[stk.at(-1)] >= nums[i]){
            stk.pop();
        }
        if (stk.length) {
            right[i] = stk.at(-1);
        }
        stk.push(i);
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        ans += right[i] - i;
    }
    return ans;
}
