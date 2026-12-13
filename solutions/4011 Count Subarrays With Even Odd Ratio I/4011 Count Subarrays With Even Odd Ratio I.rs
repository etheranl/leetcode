// @desc see:https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-i/description/

impl Solution {
    pub fn count_ratio_subarrays(nums: Vec<i32>, a: i32, b: i32) -> i32 {
        let n = nums.len();
        let mut ans = 0i64;
        let (a, b) = (a as i64, b as i64);

        for i in 0..n {
            let mut y = 0i64;
            for j in i..n {
                y += (nums[j] & 1) as i64;
                let x = (j - i + 1) as i64 - y;
                if y > 0 && x * b <= y * a {
                    ans += 1;
                }
            }
        }

        ans as i32
    }
}
