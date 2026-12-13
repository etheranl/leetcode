/**
 * @desc see:https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-ii/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @param {number[][]} queries
 * @return {number[]}
 */
function countKConstraintSubstrings(s, k, queries) {
    const cnt = [
        0,
        0
    ];
    const n = s.length;
    const d = Array(n).fill(n);
    const pre = Array(n + 1).fill(0);
    for(let i = 0, j = 0; j < n; ++j){
        cnt[+s[j]]++;
        while(Math.min(cnt[0], cnt[1]) > k){
            d[i] = j;
            cnt[+s[i++]]--;
        }
        pre[j + 1] = pre[j] + j - i + 1;
    }
    const ans = [];
    for (const [l, r] of queries){
        const p = Math.min(r + 1, d[l]);
        const a = (1 + p - l) * (p - l) / 2;
        const b = pre[r + 1] - pre[p];
        ans.push(a + b);
    }
    return ans;
}
