// @desc see:https://leetcode.com/problems/maximum-total-sum-of-k-selected-elements/description/

impl Solution {
    pub fn max_sum(mut nums: Vec<i32>, k: i32, mut mul: i32) -> i64 {
        nums.sort_unstable();
        let n = nums.len();
        let k = k as usize;
        let mut ans = 0i64;
        for i in (n - k..n).rev() {
            let m = mul.max(1) as i64;
            ans += (nums[i] as i64) * m;
            mul -= 1;
        }
        ans
    }
}
