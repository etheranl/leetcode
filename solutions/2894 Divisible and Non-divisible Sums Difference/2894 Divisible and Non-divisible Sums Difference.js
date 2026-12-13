/**
 * @desc see:https://leetcode.com/problems/divisible-and-non-divisible-sums-difference/description/
 */

/**
 * @param {number} n
 * @param {number} m
 * @return {number}
 */
function differenceOfSums(n, m) {
    let ans = 0;
    for(let i = 1; i <= n; ++i){
        ans += i % m ? i : -i;
    }
    return ans;
}
