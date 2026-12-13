/**
 * @desc see:https://leetcode.com/problems/construct-the-minimum-bitwise-array-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function minBitwiseArray(nums) {
    const ans = [];
    for (const x of nums){
        if (x === 2) {
            ans.push(-1);
        } else {
            for(let i = 1; i < 32; ++i){
                if (x >> i & 1 ^ 1) {
                    ans.push(x ^ 1 << i - 1);
                    break;
                }
            }
        }
    }
    return ans;
}
