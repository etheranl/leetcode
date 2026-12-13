/**
 * @desc see:https://leetcode.com/problems/maximum-subarray-min-product/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSumMinProduct(nums) {
    const n = nums.length;
    const left = Array(n).fill(-1);
    const right = Array(n).fill(n);
    const stk = [];
    for(let i = 0; i < n; ++i){
        while(stk.length && nums[stk.at(-1)] >= nums[i]){
            stk.pop();
        }
        if (stk.length) {
            left[i] = stk.at(-1);
        }
        stk.push(i);
    }
    stk.length = 0;
    for(let i = n - 1; i >= 0; --i){
        while(stk.length && nums[stk.at(-1)] > nums[i]){
            stk.pop();
        }
        if (stk.length) {
            right[i] = stk.at(-1);
        }
        stk.push(i);
    }
    const s = Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        s[i + 1] = s[i] + nums[i];
    }
    let ans = 0n;
    const mod = 10 ** 9 + 7;
    for(let i = 0; i < n; ++i){
        const t = BigInt(nums[i]) * BigInt(s[right[i]] - s[left[i] + 1]);
        if (ans < t) {
            ans = t;
        }
    }
    return Number(ans % BigInt(mod));
}
