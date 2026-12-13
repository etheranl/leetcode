/**
 * @desc see:https://leetcode.com/problems/resulting-string-after-adjacent-removals/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function resultingString(s) {
    const stk = [];
    const isContiguous = (a, b)=>{
        const x = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));
        return x === 1 || x === 25;
    };
    for (const c of s){
        if (stk.length && isContiguous(stk.at(-1), c)) {
            stk.pop();
        } else {
            stk.push(c);
        }
    }
    return stk.join('');
}
