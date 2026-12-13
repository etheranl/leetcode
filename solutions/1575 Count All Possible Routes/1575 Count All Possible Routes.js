/**
 * @desc see:https://leetcode.com/problems/count-all-possible-routes/description/
 */

/**
 * @param {number[]} locations
 * @param {number} start
 * @param {number} finish
 * @param {number} fuel
 * @return {number}
 */
function countRoutes(locations, start, finish, fuel) {
    const n = locations.length;
    const f = Array.from({
        length: n
    }, ()=>Array(fuel + 1).fill(-1));
    const mod = 1e9 + 7;
    const dfs = (i, k)=>{
        if (k < Math.abs(locations[i] - locations[finish])) {
            return 0;
        }
        if (f[i][k] !== -1) {
            return f[i][k];
        }
        let ans = i === finish ? 1 : 0;
        for(let j = 0; j < n; ++j){
            if (j !== i) {
                const x = Math.abs(locations[i] - locations[j]);
                ans = (ans + dfs(j, k - x)) % mod;
            }
        }
        return f[i][k] = ans;
    };
    return dfs(start, fuel);
}
