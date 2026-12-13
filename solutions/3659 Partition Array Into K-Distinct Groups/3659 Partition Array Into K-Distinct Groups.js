/**
 * @desc see:https://leetcode.com/problems/partition-array-into-k-distinct-groups/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
function partitionArray(nums, k) {
    const n = nums.length;
    if (n % k) {
        return false;
    }
    const m = n / k;
    const mx = Math.max(...nums);
    const cnt = Array(mx + 1).fill(0);
    for (const x of nums){
        if (++cnt[x] > m) {
            return false;
        }
    }
    return true;
}
