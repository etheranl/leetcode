/**
 * @desc see:https://leetcode.com/problems/exclusive-time-of-functions/description/
 */

/**
 * @param {number} n
 * @param {string[]} logs
 * @return {number[]}
 */
function exclusiveTime(n, logs) {
    const ans = Array(n).fill(0);
    let pre = 0;
    const stk = [];
    for (const log of logs){
        const [i, op, cur] = log.split(':');
        if (op[0] === 's') {
            if (stk.length) {
                ans[stk.at(-1)] += +cur - pre;
            }
            stk.push(+i);
            pre = +cur;
        } else {
            ans[stk.pop()] += +cur - pre + 1;
            pre = +cur + 1;
        }
    }
    return ans;
}
