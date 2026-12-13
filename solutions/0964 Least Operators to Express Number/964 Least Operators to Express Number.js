/**
 * @desc see:https://leetcode.com/problems/least-operators-to-express-number/description/
 */

/**
 * @param {number} x
 * @param {number} target
 * @return {number}
 */
function leastOpsExpressTarget(x, target) {
    const f = new Map();
    const dfs = (v)=>{
        if (x > v) {
            return Math.min(v * 2 - 1, 2 * (x - v));
        }
        if (f.has(v)) {
            return f.get(v);
        }
        let k = 2;
        let y = x * x;
        while(y < v){
            y *= x;
            ++k;
        }
        let ans = k - 1 + dfs(v - Math.floor(y / x));
        if (y - v < v) {
            ans = Math.min(ans, k + dfs(y - v));
        }
        f.set(v, ans);
        return ans;
    };
    return dfs(target);
}
