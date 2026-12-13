/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-buy-pens-and-pencils/description/
 */

/**
 * @param {number} total
 * @param {number} cost1
 * @param {number} cost2
 * @return {number}
 */
function waysToBuyPensPencils(total, cost1, cost2) {
    let ans = 0;
    for(let x = 0; x <= Math.floor(total / cost1); ++x){
        const y = Math.floor((total - x * cost1) / cost2) + 1;
        ans += y;
    }
    return ans;
}
