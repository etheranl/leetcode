/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-i/description/
 */

/**
 * @param {number} n
 * @param {number} x
 * @param {number} y
 * @return {number[]}
 */
function countOfPairs(n, x, y) {
    const ans = Array(n).fill(0);
    x--;
    y--;
    for(let i = 0; i < n; ++i){
        for(let j = i + 1; j < n; ++j){
            const a = j - i;
            const b = Math.abs(x - i) + Math.abs(y - j) + 1;
            const c = Math.abs(y - i) + Math.abs(x - j) + 1;
            ans[Math.min(a, b, c) - 1] += 2;
        }
    }
    return ans;
}
