/**
 * @desc see:https://leetcode.com/problems/digit-frequency-score/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function digitFrequencyScore(n) {
    let ans = 0;
    for(; n; n = Math.floor(n / 10)){
        ans += n % 10;
    }
    return ans;
}
