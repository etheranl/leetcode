/**
 * @desc see:https://leetcode.com/problems/find-the-xor-of-numbers-which-appear-twice/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function duplicateNumbersXOR(nums) {
    const cnt = Array(51).fill(0);
    let ans = 0;
    for (const x of nums){
        if (++cnt[x] === 2) {
            ans ^= x;
        }
    }
    return ans;
}
