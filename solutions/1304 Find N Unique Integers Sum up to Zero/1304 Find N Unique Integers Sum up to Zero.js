/**
 * @desc see:https://leetcode.com/problems/find-n-unique-integers-sum-up-to-zero/description/
 */

/**
 * @param {number} n
 * @return {number[]}
 */
function sumZero(n) {
    const ans = Array(n).fill(0);
    for(let i = 1, j = 0; i <= n / 2; ++i){
        ans[j++] = i;
        ans[j++] = -i;
    }
    return ans;
}
