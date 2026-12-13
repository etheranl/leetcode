/**
 * @desc see:https://leetcode.com/problems/number-of-laser-beams-in-a-bank/description/
 */

/**
 * @param {string[]} bank
 * @return {number}
 */
function numberOfBeams(bank) {
    let [ans, pre] = [
        0,
        0
    ];
    for (const row of bank){
        const cur = row.split('1').length - 1;
        if (cur) {
            ans += pre * cur;
            pre = cur;
        }
    }
    return ans;
}
