/**
 * @desc see:https://leetcode.com/problems/max-consecutive-ones-iii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function longestOnes(nums, k) {
    let [l, cnt] = [
        0,
        0
    ];
    for (const x of nums){
        cnt += x ^ 1;
        if (cnt > k) {
            cnt -= nums[l++] ^ 1;
        }
    }
    return nums.length - l;
}
