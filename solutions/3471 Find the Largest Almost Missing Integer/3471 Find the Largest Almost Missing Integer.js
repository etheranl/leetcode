/**
 * @desc see:https://leetcode.com/problems/find-the-largest-almost-missing-integer/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function largestInteger(nums, k) {
    if (k === 1) {
        const cnt = new Map();
        for (const x of nums){
            cnt.set(x, (cnt.get(x) || 0) + 1);
        }
        let ans = -1;
        for (const [x, v] of cnt.entries()){
            if (v === 1 && x > ans) {
                ans = x;
            }
        }
        return ans;
    }
    const n = nums.length;
    if (k === n) {
        return Math.max(...nums);
    }
    const f = (k)=>{
        for(let i = 0; i < n; i++){
            if (i !== k && nums[i] === nums[k]) {
                return -1;
            }
        }
        return nums[k];
    };
    return Math.max(f(0), f(n - 1));
}
