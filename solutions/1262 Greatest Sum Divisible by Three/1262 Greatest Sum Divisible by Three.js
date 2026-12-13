/**
 * @desc see:https://leetcode.com/problems/greatest-sum-divisible-by-three/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSumDivThree(nums) {
    const n = nums.length;
    const inf = 1 << 30;
    const f = Array(n + 1).fill(0).map(()=>Array(3).fill(-inf));
    f[0][0] = 0;
    for(let i = 1; i <= n; ++i){
        const x = nums[i - 1];
        for(let j = 0; j < 3; ++j){
            f[i][j] = Math.max(f[i - 1][j], f[i - 1][(j - x % 3 + 3) % 3] + x);
        }
    }
    return f[n][0];
}
