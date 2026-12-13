/**
 * @desc see:https://leetcode.com/problems/unit-conversion-i/description/
 */

/**
 * @param {number[][]} conversions
 * @return {number[]}
 */
function baseUnitConversions(conversions) {
    const mod = BigInt(1e9 + 7);
    const n = conversions.length + 1;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [s, t, w] of conversions){
        g[s].push({
            t,
            w
        });
    }
    const ans = Array(n).fill(0);
    const dfs = (s, mul)=>{
        ans[s] = mul;
        for (const { t, w } of g[s]){
            dfs(t, Number(BigInt(mul) * BigInt(w) % mod));
        }
    };
    dfs(0, 1);
    return ans;
}
