/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-upgradable-servers/description/
 */

function maxUpgrades(count, upgrade, sell, money) {
    const n = count.length;
    const ans = [];
    for(let i = 0; i < n; ++i){
        const x = (count[i] * sell[i] + money[i]) / (upgrade[i] + sell[i]) | 0;
        ans.push(Math.min(x, count[i]));
    }
    return ans;
}
