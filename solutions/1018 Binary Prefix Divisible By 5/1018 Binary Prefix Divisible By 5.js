/**
 * @desc see:https://leetcode.com/problems/binary-prefix-divisible-by-5/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean[]}
 */
function prefixesDivBy5(nums) {
    const ans = [];
    let x = 0;
    for (const v of nums){
        x = (x << 1 | v) % 5;
        ans.push(x === 0);
    }
    return ans;
}
