/**
 * @desc see:https://leetcode.com/problems/sum-of-all-odd-length-subarrays/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function sumOddLengthSubarrays(arr) {
    const n = arr.length;
    const f = Array(n).fill(arr[0]);
    const g = Array(n).fill(0);
    let ans = f[0];
    for(let i = 1; i < n; ++i){
        f[i] = g[i - 1] + arr[i] * ((i >> 1) + 1);
        g[i] = f[i - 1] + arr[i] * (i + 1 >> 1);
        ans += f[i];
    }
    return ans;
}
