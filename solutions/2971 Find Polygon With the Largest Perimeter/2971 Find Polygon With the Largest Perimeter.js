/**
 * @desc see:https://leetcode.com/problems/find-polygon-with-the-largest-perimeter/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function largestPerimeter(nums) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    const s = Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        s[i + 1] = s[i] + nums[i];
    }
    let ans = -1;
    for(let k = 3; k <= n; ++k){
        if (s[k - 1] > nums[k - 1]) {
            ans = Math.max(ans, s[k]);
        }
    }
    return ans;
}
