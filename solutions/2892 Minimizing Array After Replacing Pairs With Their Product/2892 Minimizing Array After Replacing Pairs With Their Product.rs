// @desc see:https://leetcode.com/problems/minimizing-array-after-replacing-pairs-with-their-product/description/

impl Solution {
    pub fn min_array_length(nums: Vec<i32>, k: i32) -> i32 {
        let mut ans = 1;
        let mut y = nums[0] as i128;
        let k = k as i128;
        for &x in &nums[1..] {
            if x == 0 {
                return 1;
            }
            let x = x as i128;
            if x * y <= k {
                y *= x;
            } else {
                y = x;
                ans += 1;
            }
        }
        ans
    }
}
