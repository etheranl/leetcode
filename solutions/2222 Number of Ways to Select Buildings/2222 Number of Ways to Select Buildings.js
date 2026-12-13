/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-select-buildings/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function numberOfWays(s) {
    const n = s.length;
    const l = [
        0,
        0
    ];
    const r = [
        s.split('').filter((c)=>c === '0').length,
        0
    ];
    r[1] = n - r[0];
    let ans = 0;
    for (const c of s){
        const x = c === '0' ? 0 : 1;
        r[x]--;
        ans += l[x ^ 1] * r[x ^ 1];
        l[x]++;
    }
    return ans;
}
