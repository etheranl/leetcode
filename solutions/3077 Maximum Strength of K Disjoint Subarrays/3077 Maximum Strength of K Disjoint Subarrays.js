/**
 * @desc see:https://leetcode.com/problems/maximum-strength-of-k-disjoint-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maximumStrength(nums, k) {
    const n = nums.length;
    const f = Array.from({
        length: n + 1
    }, ()=>Array.from({
            length: k + 1
        }, ()=>[
                -Infinity,
                -Infinity
            ]));
    f[0][0][0] = 0;
    for(let i = 1; i <= n; i++){
        const x = nums[i - 1];
        for(let j = 0; j <= k; j++){
            const sign = (j & 1) === 1 ? 1 : -1;
            const val = sign * x * (k - j + 1);
            f[i][j][0] = Math.max(f[i - 1][j][0], f[i - 1][j][1]);
            f[i][j][1] = Math.max(f[i][j][1], f[i - 1][j][1] + val);
            if (j > 0) {
                f[i][j][1] = Math.max(f[i][j][1], Math.max(...f[i - 1][j - 1]) + val);
            }
        }
    }
    return Math.max(...f[n][k]);
}
