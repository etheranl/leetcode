/**
 * @desc see:https://leetcode.com/problems/account-balance-after-rounded-purchase/description/
 */

/**
 * @param {number} purchaseAmount
 * @return {number}
 */
function accountBalanceAfterPurchase(purchaseAmount) {
    let [diff, x] = [
        100,
        0
    ];
    for(let y = 100; y >= 0; y -= 10){
        const t = Math.abs(y - purchaseAmount);
        if (t < diff) {
            diff = t;
            x = y;
        }
    }
    return 100 - x;
}
