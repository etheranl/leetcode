/**
 * @desc see:https://leetcode.com/problems/apply-operations-to-make-string-empty/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function lastNonEmptyString(s) {
    const cnt = Array(26).fill(0);
    const last = Array(26).fill(0);
    const n = s.length;
    let mx = 0;
    for(let i = 0; i < n; ++i){
        const c = s.charCodeAt(i) - 97;
        mx = Math.max(mx, ++cnt[c]);
        last[c] = i;
    }
    const ans = [];
    for(let i = 0; i < n; ++i){
        const c = s.charCodeAt(i) - 97;
        if (cnt[c] === mx && last[c] === i) {
            ans.push(String.fromCharCode(c + 97));
        }
    }
    return ans.join('');
}
