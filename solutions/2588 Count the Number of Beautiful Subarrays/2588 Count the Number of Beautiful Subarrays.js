/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-beautiful-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function beautifulSubarrays(nums) {
    const cnt = new Map();
    cnt.set(0, 1);
    let ans = 0;
    let mask = 0;
    for (const x of nums){
        mask ^= x;
        ans += cnt.get(mask) || 0;
        cnt.set(mask, (cnt.get(mask) || 0) + 1);
    }
    return ans;
}
