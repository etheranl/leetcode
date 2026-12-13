/**
 * @desc see:https://leetcode.com/problems/buy-two-chocolates/description/
 */

/**
 * @param {number[]} prices
 * @param {number} money
 * @return {number}
 */
function buyChoco(prices, money) {
    prices.sort((a, b)=>a - b);
    const cost = prices[0] + prices[1];
    return money < cost ? money : money - cost;
}
