/**
 * @desc see:https://leetcode.com/problems/number-of-subarrays-with-and-value-of-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function countSubarrays(nums, k) {
    let ans = 0;
    let pre = new Map();
    for (const x of nums){
        const cur = new Map();
        for (const [y, v] of pre){
            const z = x & y;
            cur.set(z, (cur.get(z) || 0) + v);
        }
        cur.set(x, (cur.get(x) || 0) + 1);
        ans += cur.get(k) || 0;
        pre = cur;
    }
    return ans;
}
