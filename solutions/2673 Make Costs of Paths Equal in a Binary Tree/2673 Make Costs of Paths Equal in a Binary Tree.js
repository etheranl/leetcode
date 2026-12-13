/**
 * @desc see:https://leetcode.com/problems/make-costs-of-paths-equal-in-a-binary-tree/description/
 */

/**
 * @param {number} n
 * @param {number[]} cost
 * @return {number}
 */
function minIncrements(n, cost) {
    let ans = 0;
    for(let i = n >> 1; i; --i){
        const [l, r] = [
            i << 1,
            i << 1 | 1
        ];
        ans += Math.abs(cost[l - 1] - cost[r - 1]);
        cost[i - 1] += Math.max(cost[l - 1], cost[r - 1]);
    }
    return ans;
}
