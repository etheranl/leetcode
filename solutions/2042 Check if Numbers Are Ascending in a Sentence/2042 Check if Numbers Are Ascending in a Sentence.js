/**
 * @desc see:https://leetcode.com/problems/check-if-numbers-are-ascending-in-a-sentence/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function areNumbersAscending(s) {
    let pre = -1;
    for (const cur of s.split(' ')){
        if (cur[0] <= '9') {
            const num = Number(cur);
            if (num <= pre) {
                return false;
            }
            pre = num;
        }
    }
    return true;
}
