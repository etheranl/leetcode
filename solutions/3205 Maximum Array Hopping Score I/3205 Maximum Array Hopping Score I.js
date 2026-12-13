/**
 * @desc see:https://leetcode.com/problems/maximum-array-hopping-score-i/description/
 */

function maxScore(nums) {
    const n = nums.length;
    const f = Array(n).fill(0);
    const dfs = (i)=>{
        if (f[i]) {
            return f[i];
        }
        for(let j = i + 1; j < n; ++j){
            f[i] = Math.max(f[i], (j - i) * nums[j] + dfs(j));
        }
        return f[i];
    };
    return dfs(0);
}
