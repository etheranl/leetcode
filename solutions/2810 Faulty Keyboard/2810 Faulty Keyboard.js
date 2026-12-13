/**
 * @desc see:https://leetcode.com/problems/faulty-keyboard/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function finalString(s) {
    const t = [];
    for (const c of s){
        if (c === 'i') {
            t.reverse();
        } else {
            t.push(c);
        }
    }
    return t.join('');
}
