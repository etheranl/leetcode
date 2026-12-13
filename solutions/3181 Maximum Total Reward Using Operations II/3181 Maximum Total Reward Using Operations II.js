/**
 * @desc see:https://leetcode.com/problems/maximum-total-reward-using-operations-ii/description/
 */

/**
 * @param {number[]} rewardValues
 * @return {number}
 */
function maxTotalReward(rewardValues) {
    rewardValues.sort((a, b)=>a - b);
    rewardValues = [
        ...new Set(rewardValues)
    ];
    let f = 1n;
    for (const x of rewardValues){
        const mask = (1n << BigInt(x)) - 1n;
        f = f | (f & mask) << BigInt(x);
    }
    return f.toString(2).length - 1;
}
