/**
 * @desc see:https://leetcode.com/problems/number-of-equivalent-domino-pairs/description/
 */

/**
 * @param {number[][]} dominoes
 * @return {number}
 */
function numEquivDominoPairs(dominoes) {
    const cnt = new Array(100).fill(0);
    let ans = 0;
    for (const [a, b] of dominoes){
        const key = a < b ? a * 10 + b : b * 10 + a;
        ans += cnt[key];
        cnt[key]++;
    }
    return ans;
}
