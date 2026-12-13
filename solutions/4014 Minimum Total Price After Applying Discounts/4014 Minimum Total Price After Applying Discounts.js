/**
 * @desc see:https://leetcode.com/problems/minimum-total-price-after-applying-discounts/description/
 */

/**
 * @param {number[]} prices
 * @param {number[]} discounts
 * @return {number}
 */
function minPrice(prices, discounts) {
    prices.sort((a, b)=>a - b);
    discounts.sort((a, b)=>a - b);
    let i = prices.length - 1;
    let j = discounts.length - 1;
    let ans = 0;
    while(i >= 0 && j >= 0){
        ans += prices[i] * (100 - discounts[j]) / 100;
        i--;
        j--;
    }
    while(i >= 0){
        ans += prices[i];
        i--;
    }
    return ans;
}
