/**
 * @desc see:https://leetcode.com/problems/check-if-it-is-possible-to-split-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} m
 * @return {boolean}
 */
function canSplitArray(nums, m) {
    const n = nums.length;
    const s = new Array(n + 1).fill(0);
    for(let i = 1; i <= n; ++i){
        s[i] = s[i - 1] + nums[i - 1];
    }
    const f = Array(n).fill(0).map(()=>Array(n).fill(-1));
    const dfs = (i, j)=>{
        if (i === j) {
            return true;
        }
        if (f[i][j] !== -1) {
            return f[i][j] === 1;
        }
        for(let k = i; k < j; ++k){
            const a = k === i || s[k + 1] - s[i] >= m;
            const b = k === j - 1 || s[j + 1] - s[k + 1] >= m;
            if (a && b && dfs(i, k) && dfs(k + 1, j)) {
                f[i][j] = 1;
                return true;
            }
        }
        f[i][j] = 0;
        return false;
    };
    return dfs(0, n - 1);
}
