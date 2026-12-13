/**
 * @desc see:https://leetcode.com/problems/maximum-points-after-enemy-battles/description/
 */

/**
 * @param {number[]} enemyEnergies
 * @param {number} currentEnergy
 * @return {number}
 */
function maximumPoints(enemyEnergies, currentEnergy) {
    enemyEnergies.sort((a, b)=>a - b);
    if (currentEnergy < enemyEnergies[0]) {
        return 0;
    }
    let ans = 0;
    for(let i = enemyEnergies.length - 1; ~i; --i){
        ans += Math.floor(currentEnergy / enemyEnergies[0]);
        currentEnergy %= enemyEnergies[0];
        currentEnergy += enemyEnergies[i];
    }
    return ans;
}
