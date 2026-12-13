/**
 * @desc see:https://leetcode.com/problems/generate-a-string-with-characters-that-have-odd-counts/description/
 */

/**
 * @param {number} n
 * @return {string}
 */
function generateTheString(n) {
    const ans = Array(n).fill('a');
    if (n % 2 === 0) {
        ans[0] = 'b';
    }
    return ans.join('');
}
