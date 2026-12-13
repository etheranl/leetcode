/**
 * @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/description/
 */

/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  let hold = -Infinity, sold = 0, rest = 0;
  for (const price of prices) {
    const prevSold = sold;
    sold = hold + price;
    hold = Math.max(hold, rest - price);
    rest = Math.max(rest, prevSold);
  }
  return Math.max(sold, rest);
};
