/**
 * @desc see:https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function minimumXORSum(nums1, nums2) {
    const n = nums1.length;
    const f = Array(n + 1).fill(0).map(()=>Array(1 << n).fill(1 << 30));
    f[0][0] = 0;
    for(let i = 1; i <= n; ++i){
        for(let j = 0; j < 1 << n; ++j){
            for(let k = 0; k < n; ++k){
                if ((j >> k & 1) === 1) {
                    f[i][j] = Math.min(f[i][j], f[i - 1][j ^ 1 << k] + (nums1[i - 1] ^ nums2[k]));
                }
            }
        }
    }
    return f[n][(1 << n) - 1];
}
