/**
 * @desc see:https://leetcode.com/problems/hash-divided-string/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
function stringHash(s, k) {
    const ans = [];
    const n = s.length;
    for(let i = 0; i < n; i += k){
        let t = 0;
        for(let j = i; j < i + k; j++){
            t += s.charCodeAt(j) - 97;
        }
        const hashedChar = t % 26;
        ans.push(String.fromCharCode(97 + hashedChar));
    }
    return ans.join('');
}
