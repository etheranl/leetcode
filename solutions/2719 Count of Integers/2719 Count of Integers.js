/**
 * @desc see:https://leetcode.com/problems/count-of-integers/description/
 */

/**
 * @param {string} num1
 * @param {string} num2
 * @param {number} min_sum
 * @param {number} max_sum
 * @return {number}
 */
function count(num1, num2, min_sum, max_sum) {
    const mod = 1e9 + 7;
    const f = Array.from({
        length: 23
    }, ()=>Array(220).fill(-1));
    let num = num2;
    const dfs = (pos, s, limit)=>{
        if (pos >= num.length) {
            return s >= min_sum && s <= max_sum ? 1 : 0;
        }
        if (!limit && f[pos][s] !== -1) {
            return f[pos][s];
        }
        let ans = 0;
        const up = limit ? +num[pos] : 9;
        for(let i = 0; i <= up; i++){
            ans = (ans + dfs(pos + 1, s + i, limit && i === up)) % mod;
        }
        if (!limit) {
            f[pos][s] = ans;
        }
        return ans;
    };
    const a = dfs(0, 0, true);
    num = (BigInt(num1) - 1n).toString();
    f.forEach((v)=>v.fill(-1));
    const b = dfs(0, 0, true);
    return (a - b + mod) % mod;
}
