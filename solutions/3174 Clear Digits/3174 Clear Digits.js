/**
 * @desc see:https://leetcode.com/problems/clear-digits/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function clearDigits(s) {
    const stk = [];
    for (const c of s){
        if (!isNaN(parseInt(c))) {
            stk.pop();
        } else {
            stk.push(c);
        }
    }
    return stk.join('');
}
