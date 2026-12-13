/**
 * @desc see:https://leetcode.com/problems/circular-permutation-in-binary-representation/description/
 */

/**
 * @param {number} n
 * @param {number} start
 * @return {number[]}
 */
function circularPermutation(n, start) {
    const ans = [];
    for(let i = 0; i < 1 << n; ++i){
        ans.push(i ^ i >> 1 ^ start);
    }
    return ans;
}
