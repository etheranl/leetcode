/**
 * @desc see:https://leetcode.com/problems/last-moment-before-all-ants-fall-out-of-a-plank/description/
 */

/**
 * @param {number} n
 * @param {number[]} left
 * @param {number[]} right
 * @return {number}
 */
function getLastMoment(n, left, right) {
    let ans = 0;
    for (const x of left){
        ans = Math.max(ans, x);
    }
    for (const x of right){
        ans = Math.max(ans, n - x);
    }
    return ans;
}
