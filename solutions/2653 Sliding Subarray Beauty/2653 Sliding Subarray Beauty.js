/**
 * @desc see:https://leetcode.com/problems/sliding-subarray-beauty/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
function getSubarrayBeauty(nums, k, x) {
    const n = nums.length;
    const cnt = new Array(101).fill(0);
    for(let i = 0; i < k; ++i){
        ++cnt[nums[i] + 50];
    }
    const ans = new Array(n - k + 1);
    const f = (x)=>{
        let s = 0;
        for(let i = 0; i < 50; ++i){
            s += cnt[i];
            if (s >= x) {
                return i - 50;
            }
        }
        return 0;
    };
    ans[0] = f(x);
    for(let i = k, j = 1; i < n; ++i, ++j){
        cnt[nums[i] + 50]++;
        cnt[nums[i - k] + 50]--;
        ans[j] = f(x);
    }
    return ans;
}
