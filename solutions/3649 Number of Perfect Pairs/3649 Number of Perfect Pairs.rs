// @desc see:https://leetcode.com/problems/number-of-perfect-pairs/description/

impl Solution {
    pub fn perfect_pairs(nums: Vec<i32>) -> i64 {
        let mut a: Vec<i64> = nums.into_iter().map(|x| (x as i64).abs()).collect();
        a.sort_unstable();
        let mut left = 0usize;
        let mut ans = 0i64;
        for (j, &b) in a.iter().enumerate() {
            while a[left] * 2 < b {
                left += 1;
            }
            ans += (j - left) as i64;
        }
        ans
    }
}
