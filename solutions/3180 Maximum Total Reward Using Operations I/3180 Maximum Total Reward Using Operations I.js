/**
 * @desc see:https://leetcode.com/problems/maximum-total-reward-using-operations-i/description/
 */

/**
 * @param {number[]} rewardValues
 * @return {number}
 */
function maxTotalReward(rewardValues) {
    rewardValues.sort((a, b)=>a - b);
    const search = (x)=>{
        let [l, r] = [
            0,
            rewardValues.length
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (rewardValues[mid] > x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    const f = Array(rewardValues.at(-1) << 1).fill(-1);
    const dfs = (x)=>{
        if (f[x] !== -1) {
            return f[x];
        }
        let ans = 0;
        for(let i = search(x); i < rewardValues.length; ++i){
            ans = Math.max(ans, rewardValues[i] + dfs(x + rewardValues[i]));
        }
        return f[x] = ans;
    };
    return dfs(0);
}
