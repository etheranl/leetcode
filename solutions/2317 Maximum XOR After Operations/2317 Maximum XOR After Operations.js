/**
 * @desc see:https://leetcode.com/problems/maximum-xor-after-operations/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumXOR(nums) {
    let ans = 0;
    for (const x of nums){
        ans |= x;
    }
    return ans;
}
