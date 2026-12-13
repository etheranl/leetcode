/**
 * @desc see:https://leetcode.com/problems/count-square-sum-triples/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function countTriples(n) {
    let ans = 0;
    for(let a = 1; a < n; a++){
        for(let b = 1; b < n; b++){
            const x = a * a + b * b;
            const c = Math.floor(Math.sqrt(x));
            if (c <= n && c * c === x) {
                ans++;
            }
        }
    }
    return ans;
}
