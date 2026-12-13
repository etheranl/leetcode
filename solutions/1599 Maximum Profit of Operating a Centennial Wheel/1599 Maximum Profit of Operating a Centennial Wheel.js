/**
 * @desc see:https://leetcode.com/problems/maximum-profit-of-operating-a-centennial-wheel/description/
 */

/**
 * @param {number[]} customers
 * @param {number} boardingCost
 * @param {number} runningCost
 * @return {number}
 */
function minOperationsMaxProfit(customers, boardingCost, runningCost) {
    let ans = -1;
    let [mx, t, wait, i] = [
        0,
        0,
        0,
        0
    ];
    while(wait > 0 || i < customers.length){
        wait += i < customers.length ? customers[i] : 0;
        let up = Math.min(4, wait);
        wait -= up;
        ++i;
        t += up * boardingCost - runningCost;
        if (t > mx) {
            mx = t;
            ans = i;
        }
    }
    return ans;
}
