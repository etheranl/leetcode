/**
 * @desc see:https://leetcode.com/problems/maximum-balanced-shipments/description/
 */

/**
 * @param {number[]} weight
 * @return {number}
 */
function maxBalancedShipments(weight) {
    let [ans, mx] = [
        0,
        0
    ];
    for (const x of weight){
        mx = Math.max(mx, x);
        if (x < mx) {
            ans++;
            mx = 0;
        }
    }
    return ans;
}
