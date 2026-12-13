/**
 * @desc see:https://leetcode.com/problems/maximize-palindrome-length-from-subsequences/description/
 */

/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
function longestPalindrome(word1, word2) {
    const s = word1 + word2;
    const n = s.length;
    const f = Array.from({
        length: n
    }, ()=>Array.from({
            length: n
        }, ()=>0));
    for(let i = 0; i < n; ++i){
        f[i][i] = 1;
    }
    let ans = 0;
    for(let i = n - 2; ~i; --i){
        for(let j = i + 1; j < n; ++j){
            if (s[i] === s[j]) {
                f[i][j] = f[i + 1][j - 1] + 2;
                if (i < word1.length && j >= word1.length) {
                    ans = Math.max(ans, f[i][j]);
                }
            } else {
                f[i][j] = Math.max(f[i + 1][j], f[i][j - 1]);
            }
        }
    }
    return ans;
}
