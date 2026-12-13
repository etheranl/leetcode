// @desc see:https://leetcode.com/problems/subsequence-of-size-k-with-the-largest-even-sum/description/

impl Solution {
    pub fn largest_even_sum(mut nums: Vec<i32>, k: i32) -> i64 {
        nums.sort_unstable();
        let n = nums.len();
        let k = k as usize;
        let sum: i64 = nums[n - k..].iter().map(|&x| x as i64).sum();
        if sum % 2 == 0 {
            return sum;
        }
        let mut mx_odd: Option<i64> = None;
        let mut mx_even: Option<i64> = None;
        for &x in &nums[..n - k] {
            if x % 2 == 1 {
                mx_odd = Some(x as i64);
            } else {
                mx_even = Some(x as i64);
            }
        }
        let mut mi_odd: Option<i64> = None;
        let mut mi_even: Option<i64> = None;
        for &x in nums[n - k..].iter().rev() {
            if x % 2 == 1 {
                mi_odd = Some(x as i64);
            } else {
                mi_even = Some(x as i64);
            }
        }
        let mut ans = -1i64;
        if let (Some(mi_e), Some(mx_o)) = (mi_even, mx_odd) {
            ans = ans.max(sum - mi_e + mx_o);
        }
        if let (Some(mi_o), Some(mx_e)) = (mi_odd, mx_even) {
            ans = ans.max(sum - mi_o + mx_e);
        }
        ans
    }
}
