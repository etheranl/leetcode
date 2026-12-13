// @desc see:https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-i/description/

impl Solution {
    pub fn count_valid_subarrays(nums: Vec<i32>, x: i32) -> i32 {
        let n = nums.len();
        let x64 = x as i64;
        let mut ans = 0;

        for l in 0..n {
            let mut s = 0i64;
            for &num in &nums[l..n] {
                s += num as i64;
                if s % 10 == x64 {
                    let mut t = s;
                    while t >= 10 {
                        t /= 10;
                    }
                    if t == x64 {
                        ans += 1;
                    }
                }
            }
        }
        ans
    }
}
