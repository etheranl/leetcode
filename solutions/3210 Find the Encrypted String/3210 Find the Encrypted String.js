/**
 * @desc see:https://leetcode.com/problems/find-the-encrypted-string/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
function getEncryptedString(s, k) {
    const cs = [];
    const n = s.length;
    for(let i = 0; i < n; ++i){
        cs[i] = s[(i + k) % n];
    }
    return cs.join('');
}
