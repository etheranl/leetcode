/**
 * @desc see:https://leetcode.com/problems/pairs-of-songs-with-total-durations-divisible-by-60/description/
 */

/**
 * @param {number[]} time
 * @return {number}
 */
function numPairsDivisibleBy60(time) {
    const cnt = new Array(60).fill(0);
    let ans = 0;
    for (let x of time){
        x %= 60;
        const y = (60 - x) % 60;
        ans += cnt[y];
        ++cnt[x];
    }
    return ans;
}
