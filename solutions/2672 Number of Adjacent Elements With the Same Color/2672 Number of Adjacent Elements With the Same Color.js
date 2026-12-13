/**
 * @desc see:https://leetcode.com/problems/number-of-adjacent-elements-with-the-same-color/description/
 */

/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
function colorTheArray(n, queries) {
    const nums = new Array(n).fill(0);
    const ans = [];
    let x = 0;
    for (const [i, c] of queries){
        if (i > 0 && nums[i] > 0 && nums[i - 1] == nums[i]) {
            --x;
        }
        if (i < n - 1 && nums[i] > 0 && nums[i + 1] == nums[i]) {
            --x;
        }
        if (i > 0 && nums[i - 1] == c) {
            ++x;
        }
        if (i < n - 1 && nums[i + 1] == c) {
            ++x;
        }
        ans.push(x);
        nums[i] = c;
    }
    return ans;
}
