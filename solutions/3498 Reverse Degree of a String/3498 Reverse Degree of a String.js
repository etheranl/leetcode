/**
 * @desc see:https://leetcode.com/problems/reverse-degree-of-a-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function reverseDegree(s) {
    let ans = 0;
    for(let i = 1; i <= s.length; ++i){
        const x = 26 - (s.charCodeAt(i - 1) - 'a'.charCodeAt(0));
        ans += i * x;
    }
    return ans;
}
