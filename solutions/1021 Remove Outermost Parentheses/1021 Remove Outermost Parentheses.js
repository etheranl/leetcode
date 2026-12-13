/**
 * @desc see:https://leetcode.com/problems/remove-outermost-parentheses/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function removeOuterParentheses(s) {
    let res = '';
    let depth = 0;
    for (const c of s){
        if (c === '(') {
            depth++;
        }
        if (depth !== 1) {
            res += c;
        }
        if (c === ')') {
            depth--;
        }
    }
    return res;
}
