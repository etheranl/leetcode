/**
 * @desc see:https://leetcode.com/problems/select-k-disjoint-special-substrings/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {boolean}
 */
var maxSubstringLength = function(s, k) {
    if (k === 0) return true;
    const n = s.length;
    const cnt = new Int32Array(26);
    const first = new Int32Array(26).fill(-1);
    const last = new Int32Array(26).fill(-1);
    for (let i = 0; i < n; i++) {
        const c = s.charCodeAt(i) - 97;
        cnt[c]++;
        if (first[c] === -1) first[c] = i;
        last[c] = i;
    }

    const intervals = [];
    for (let a = 0; a < 26; a++) {
        const i = first[a];
        if (i === -1) continue;
        for (let b = 0; b < 26; b++) {
            const j = last[b];
            if (j === -1 || i > j) continue;
            let total = 0;
            for (let c = 0; c < 26; c++) {
                if (i <= first[c] && last[c] <= j) {
                    total += cnt[c];
                }
            }
            if (total === j - i + 1 && total < n) {
                intervals.push([i, j]);
            }
        }
    }

    intervals.sort((a, b) => a[1] - b[1]);
    let selected = 0;
    let right = -1;
    for (const [l, r] of intervals) {
        if (l > right) {
            selected++;
            right = r;
            if (selected >= k) return true;
        }
    }
    return false;
};
