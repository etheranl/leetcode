/**
 * @desc see:https://leetcode.com/problems/remove-k-balanced-substrings/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var removeSubstring = function(s, k) {
    const chars = [];
    const cnts = [];
    for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (chars.length > 0 && chars[chars.length - 1] === c) {
            cnts[cnts.length - 1]++;
        } else {
            chars.push(c);
            cnts.push(1);
        }
        const len = chars.length;
        if (c === ')' && len > 1 && cnts[len - 1] === k && cnts[len - 2] >= k) {
            chars.pop();
            cnts.pop();
            cnts[len - 2] -= k;
            if (cnts[len - 2] === 0) {
                chars.pop();
                cnts.pop();
            }
        }
    }
    const out = [];
    for (let i = 0; i < chars.length; i++) {
        out.push(chars[i].repeat(cnts[i]));
    }
    return out.join('');
};
