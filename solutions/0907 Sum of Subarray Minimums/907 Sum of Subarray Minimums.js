/**
 * @desc see:https://leetcode.com/problems/sum-of-subarray-minimums/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function sumSubarrayMins(arr) {
    const n = arr.length;
    const left = Array(n).fill(-1);
    const right = Array(n).fill(n);
    const stk = [];
    for(let i = 0; i < n; ++i){
        while(stk.length > 0 && arr[stk.at(-1)] >= arr[i]){
            stk.pop();
        }
        if (stk.length > 0) {
            left[i] = stk.at(-1);
        }
        stk.push(i);
    }
    stk.length = 0;
    for(let i = n - 1; ~i; --i){
        while(stk.length > 0 && arr[stk.at(-1)] > arr[i]){
            stk.pop();
        }
        if (stk.length > 0) {
            right[i] = stk.at(-1);
        }
        stk.push(i);
    }
    const mod = 1e9 + 7;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        ans += (i - left[i]) * (right[i] - i) % mod * arr[i] % mod;
        ans %= mod;
    }
    return ans;
}
