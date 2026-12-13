/**
 * @desc see:https://leetcode.com/problems/shortest-matching-substring/description/
 */

/**
 * @param {string} s
 * @param {string} p
 * @return {number}
 */
var shortestMatchingSubstring = function(s, p) {
    const n = s.length;
    const starts = (pat) => {
        const m = pat.length;
        if (m === 0) {
            const res = new Int32Array(n + 1);
            for (let i = 0; i <= n; i++) res[i] = i;
            return res;
        }
        const lps = new Int32Array(m);
        let len = 0;
        for (let i = 1; i < m; ) {
            if (pat[i] === pat[len]) {
                lps[i++] = ++len;
            } else if (len > 0) {
                len = lps[len - 1];
            } else {
                i++;
            }
        }
        const res = [];
        for (let i = 0, j = 0; i < n; ) {
            if (s[i] === pat[j]) {
                i++;
                j++;
                if (j === m) {
                    res.push(i - m);
                    j = lps[j - 1];
                }
            } else if (j > 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
        return res;
    };

    const star1 = p.indexOf('*');
    const star2 = p.indexOf('*', star1 + 1);
    const a = p.slice(0, star1);
    const b = p.slice(star1 + 1, star2);
    const c = p.slice(star2 + 1);

    const A = starts(a);
    const B = starts(b);
    const C = starts(c);
    const la = a.length;
    const lb = b.length;
    const lc = c.length;

    let ans = n + 1;
    let j = 0;
    let k = 0;
    for (let idx = 0; idx < A.length; idx++) {
        const i = A[idx];
        while (j < B.length && B[j] < i + la) j++;
        if (j === B.length) break;
        while (k < C.length && C[k] < B[j] + lb) k++;
        if (k === C.length) break;
        const cand = C[k] + lc - i;
        if (cand < ans) ans = cand;
    }
    return ans > n ? -1 : ans;
};
