/**
 * @desc see:https://leetcode.com/problems/baseball-game/description/
 */

/**
 * @param {string[]} operations
 * @return {number}
 */
function calPoints(operations) {
    const stk = [];
    for (const op of operations){
        if (op === '+') {
            stk.push(stk.at(-1) + stk.at(-2));
        } else if (op === 'D') {
            stk.push(stk.at(-1) << 1);
        } else if (op === 'C') {
            stk.pop();
        } else {
            stk.push(+op);
        }
    }
    return stk.reduce((a, b)=>a + b, 0);
}
