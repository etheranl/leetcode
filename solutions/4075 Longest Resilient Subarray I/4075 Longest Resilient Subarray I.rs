// @desc see:https://leetcode.com/problems/longest-resilient-subarray-i/description/

impl Solution {
    pub fn resilient_subarray(nums: Vec<i32>, k: i32) -> i32 {
        let mut ans = 0i32;
        let mut cnt = 0i32;
        for (i, &v) in nums.iter().enumerate() {
            let x = v % k;
            if i > 0 && nums[i - 1] % k == x {
                cnt += 1;
            } else {
                cnt = 1;
            }
            if (x as i64 * (cnt as i64 - 1)) % (k as i64) == 0 {
                ans = ans.max(cnt);
            }
        }
        ans
    }
}
