/**
 * @desc see:https://leetcode.com/problems/find-the-k-or-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function findKOr(nums, k) {
    let ans = 0;
    for(let i = 0; i < 32; ++i){
        let cnt = 0;
        for (const x of nums){
            cnt += x >> i & 1;
        }
        if (cnt >= k) {
            ans |= 1 << i;
        }
    }
    return ans;
}
