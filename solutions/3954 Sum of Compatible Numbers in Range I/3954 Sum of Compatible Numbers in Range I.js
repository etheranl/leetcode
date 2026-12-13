/**
 * @desc see:https://leetcode.com/problems/sum-of-compatible-numbers-in-range-i/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function sumOfGoodIntegers(n, k) {
    let ans = 0;
    const start = Math.max(1, n - k);
    const end = n + k;
    for(let x = start; x <= end; x++){
        if ((n & x) === 0) {
            ans += x;
        }
    }
    return ans;
}
