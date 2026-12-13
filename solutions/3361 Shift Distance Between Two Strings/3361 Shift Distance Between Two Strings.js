/**
 * @desc see:https://leetcode.com/problems/shift-distance-between-two-strings/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @param {number[]} nextCost
 * @param {number[]} previousCost
 * @return {number}
 */
function shiftDistance(s, t, nextCost, previousCost) {
    const m = 26;
    const s1 = Array((m << 1) + 1).fill(0);
    const s2 = Array((m << 1) + 1).fill(0);
    for(let i = 0; i < m << 1; i++){
        s1[i + 1] = s1[i] + nextCost[i % m];
        s2[i + 1] = s2[i] + previousCost[(i + 1) % m];
    }
    let ans = 0;
    const a = 'a'.charCodeAt(0);
    for(let i = 0; i < s.length; i++){
        const x = s.charCodeAt(i) - a;
        const y = t.charCodeAt(i) - a;
        const c1 = s1[y + (y < x ? m : 0)] - s1[x];
        const c2 = s2[x + (x < y ? m : 0)] - s2[y];
        ans += Math.min(c1, c2);
    }
    return ans;
}
