/**
 * @desc see:https://leetcode.com/problems/transform-binary-string-using-subsequence-sort/description/
 */

/**
 * @param {string} s
 * @param {string[]} strs
 * @return {boolean[]}
 */
var transformStr = function(s, strs) {
    const n = s.length;
    const prefix = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + (s.charCodeAt(i) === 49 ? 1 : 0);
    }
    const total = prefix[n];
    const result = new Array(strs.length);
    for (let i = 0; i < strs.length; i++) {
        const t = strs[i];
        let left = 0;
        let right = 0;
        for (let j = 0; j < n; j++) {
            const ch = t.charCodeAt(j);
            if (ch === 49) left++;
            const nr = right + (ch !== 48 ? 1 : 0);
            right = nr < prefix[j + 1] ? nr : prefix[j + 1];
            if (left > right) break;
        }
        result[i] = left <= total && total <= right;
    }
    return result;
};
