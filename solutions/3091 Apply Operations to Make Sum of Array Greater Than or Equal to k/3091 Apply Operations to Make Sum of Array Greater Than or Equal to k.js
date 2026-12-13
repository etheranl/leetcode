/**
 * @desc see:https://leetcode.com/problems/apply-operations-to-make-sum-of-array-greater-than-or-equal-to-k/description/
 */

/**
 * @param {number} k
 * @return {number}
 */
function minOperations(k) {
    let ans = k;
    for(let a = 0; a < k; ++a){
        const x = a + 1;
        const b = Math.ceil(k / x) - 1;
        ans = Math.min(ans, a + b);
    }
    return ans;
}
