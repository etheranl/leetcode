/**
 * @desc see:https://leetcode.com/problems/water-bottles-ii/description/
 */

/**
 * @param {number} numBottles
 * @param {number} numExchange
 * @return {number}
 */
function maxBottlesDrunk(numBottles, numExchange) {
    let ans = numBottles;
    while(numBottles >= numExchange){
        numBottles -= numExchange;
        ++numExchange;
        ++ans;
        ++numBottles;
    }
    return ans;
}
