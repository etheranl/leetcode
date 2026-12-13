/**
 * @desc see:https://leetcode.com/problems/shortest-distance-to-a-character/description/
 */

/**
 * @param {string} s
 * @param {character} c
 * @return {number[]}
 */
function shortestToChar(s, c) {
    const n = s.length;
    const inf = 1 << 30;
    const ans = new Array(n).fill(inf);
    for(let i = 0, pre = -inf; i < n; ++i){
        if (s[i] === c) {
            pre = i;
        }
        ans[i] = i - pre;
    }
    for(let i = n - 1, suf = inf; i >= 0; --i){
        if (s[i] === c) {
            suf = i;
        }
        ans[i] = Math.min(ans[i], suf - i);
    }
    return ans;
}
