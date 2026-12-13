/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-a-swap/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function getSmallestString(s) {
    const n = s.length;
    const cs = s.split('');
    for(let i = 1; i < n; ++i){
        const a = cs[i - 1];
        const b = cs[i];
        if (a > b && +a % 2 === +b % 2) {
            cs[i - 1] = b;
            cs[i] = a;
            return cs.join('');
        }
    }
    return s;
}
