/**
 * @desc see:https://leetcode.com/problems/maximize-total-tastiness-of-purchased-fruits/description/
 */

/**
 * @param {number[]} price
 * @param {number[]} tastiness
 * @param {number} maxAmount
 * @param {number} maxCoupons
 * @return {number}
 */
var maxTastiness = function(price, tastiness, maxAmount, maxCoupons) {
  const n = price.length;
  const map = new Map();

  return dp(0, maxAmount, maxCoupons);

  function dp(index, remainingAmount, remainingCoupons) {
    if (index === n) return 0;

    const key = `${index}_${remainingAmount}_${remainingCoupons}`;
    if (map.has(key)) return map.get(key);

    let maxValue = dp(index + 1, remainingAmount, remainingCoupons);

    if (price[index] <= remainingAmount) {
      maxValue = Math.max(
        maxValue,
        tastiness[index] + dp(index + 1, remainingAmount - price[index], remainingCoupons)
      );
    }

    if (remainingCoupons > 0) {
      const discountedPrice = Math.floor(price[index] / 2);
      if (discountedPrice <= remainingAmount) {
        maxValue = Math.max(
          maxValue,
          tastiness[index] + dp(index + 1, remainingAmount - discountedPrice, remainingCoupons - 1)
        );
      }
    }

    map.set(key, maxValue);
    return maxValue;
  }
};
