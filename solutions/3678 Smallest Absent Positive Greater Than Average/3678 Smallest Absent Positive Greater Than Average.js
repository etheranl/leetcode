/**
 * @desc see:https://leetcode.com/problems/smallest-absent-positive-greater-than-average/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function smallestAbsent(nums) {
    const s = new Set(nums);
    const sum = nums.reduce((a, b)=>a + b, 0);
    let ans = Math.max(1, Math.floor(sum / nums.length) + 1);
    while(s.has(ans)){
        ans++;
    }
    return ans;
}
