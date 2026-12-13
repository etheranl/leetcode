/**
 * @desc see:https://leetcode.com/problems/count-pairs-that-form-a-complete-day-ii/description/
 */

/**
 * @param {number[]} hours
 * @return {number}
 */
function countCompleteDayPairs(hours) {
    const cnt = Array(24).fill(0);
    let ans = 0;
    for (const x of hours){
        ans += cnt[(24 - x % 24) % 24];
        ++cnt[x % 24];
    }
    return ans;
}
