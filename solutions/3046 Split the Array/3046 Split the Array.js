/**
 * @desc see:https://leetcode.com/problems/split-the-array/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function isPossibleToSplit(nums) {
    const cnt = Array(101).fill(0);
    for (const x of nums){
        if (++cnt[x] >= 3) {
            return false;
        }
    }
    return true;
}
