/**
 * @desc see:https://leetcode.com/problems/count-strictly-increasing-subarrays/description/
 */

function countSubarrays(nums) {
    let [ans, cnt] = [
        1,
        1
    ];
    for(let i = 1; i < nums.length; ++i){
        if (nums[i - 1] < nums[i]) {
            ++cnt;
        } else {
            cnt = 1;
        }
        ans += cnt;
    }
    return ans;
}
