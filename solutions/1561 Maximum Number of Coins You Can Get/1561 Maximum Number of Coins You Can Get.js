/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-coins-you-can-get/description/
 */

/**
 * @param {number[]} piles
 * @return {number}
 */
function maxCoins(piles) {
    piles.sort((a, b)=>a - b);
    let ans = 0;
    for(let i = piles.length / 3; i < piles.length; i += 2){
        ans += piles[i];
    }
    return ans;
}
