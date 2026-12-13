/**
 * @desc see:https://leetcode.com/problems/find-the-longest-semi-repetitive-substring/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function longestSemiRepetitiveSubstring(s) {
    const n = s.length;
    let ans = 1;
    for(let i = 1, j = 0, cnt = 0; i < n; ++i){
        cnt += s[i] === s[i - 1] ? 1 : 0;
        for(; cnt > 1; ++j){
            cnt -= s[j] === s[j + 1] ? 1 : 0;
        }
        ans = Math.max(ans, i - j + 1);
    }
    return ans;
}
