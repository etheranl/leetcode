/**
 * @desc see:https://leetcode.com/problems/first-matching-character-from-both-ends/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function firstMatchingIndex(s) {
    const n = s.length;
    for(let i = 0; i < Math.floor(n / 2) + 1; i++){
        if (s[i] === s[n - i - 1]) {
            return i;
        }
    }
    return -1;
}
