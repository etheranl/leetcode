/**
 * @desc see:https://leetcode.com/problems/find-the-maximum-divisibility-score/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} divisors
 * @return {number}
 */
function maxDivScore(nums, divisors) {
    let ans = divisors[0];
    let mx = 0;
    for (const div of divisors){
        const cnt = nums.reduce((a, b)=>a + (b % div == 0 ? 1 : 0), 0);
        if (mx < cnt) {
            mx = cnt;
            ans = div;
        } else if (mx === cnt && ans > div) {
            ans = div;
        }
    }
    return ans;
}
