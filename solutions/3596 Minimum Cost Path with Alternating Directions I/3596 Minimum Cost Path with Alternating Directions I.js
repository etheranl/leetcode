/**
 * @desc see:https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-i/description/
 */

function minCost(m, n) {
    if (m === 1 && n === 1) {
        return 1;
    }
    if (m === 1 && n === 2) {
        return 3;
    }
    if (m === 2 && n === 1) {
        return 3;
    }
    return -1;
}
