/**
 * @desc see:https://leetcode.com/problems/maximal-range-that-each-element-is-maximum-in-it/description/
 */

function maximumLengthOfRanges(nums) {
    const n = nums.length;
    const left = Array(n).fill(-1);
    const right = Array(n).fill(n);
    const stk = [];
    for(let i = 0; i < n; ++i){
        while(stk.length && nums[stk.at(-1)] <= nums[i]){
            stk.pop();
        }
        if (stk.length) {
            left[i] = stk.at(-1);
        }
        stk.push(i);
    }
    stk.length = 0;
    for(let i = n - 1; i >= 0; --i){
        while(stk.length && nums[stk.at(-1)] <= nums[i]){
            stk.pop();
        }
        if (stk.length) {
            right[i] = stk.at(-1);
        }
        stk.push(i);
    }
    return left.map((l, i)=>right[i] - l - 1);
}
