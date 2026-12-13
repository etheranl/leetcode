/**
 * @desc see:https://leetcode.com/problems/distribute-money-to-maximum-children/description/
 */

/**
 * @param {number} money
 * @param {number} children
 * @return {number}
 */
function distMoney(money, children) {
    if (money < children) {
        return -1;
    }
    if (money > 8 * children) {
        return children - 1;
    }
    if (money === 8 * children - 4) {
        return children - 2;
    }
    return Math.floor((money - children) / 7);
}
