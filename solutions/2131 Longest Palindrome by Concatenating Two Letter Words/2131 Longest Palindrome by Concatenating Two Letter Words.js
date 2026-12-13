/**
 * @desc see:https://leetcode.com/problems/longest-palindrome-by-concatenating-two-letter-words/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
function longestPalindrome(words) {
    const cnt = new Map();
    for (const w of words)cnt.set(w, (cnt.get(w) || 0) + 1);
    let [ans, x] = [
        0,
        0
    ];
    for (const [k, v] of cnt.entries()){
        if (k[0] === k[1]) {
            x += v & 1;
            ans += Math.floor(v / 2) * 2 * 2;
        } else {
            ans += Math.min(v, cnt.get(k[1] + k[0]) || 0) * 2;
        }
    }
    ans += x ? 2 : 0;
    return ans;
}
