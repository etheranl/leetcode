/**
 * @desc see:https://leetcode.com/problems/sum-multiples/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function sumOfMultiples(n) {
    let ans = 0;
    for(let x = 1; x <= n; ++x){
        if (x % 3 === 0 || x % 5 === 0 || x % 7 === 0) {
            ans += x;
        }
    }
    return ans;
}
