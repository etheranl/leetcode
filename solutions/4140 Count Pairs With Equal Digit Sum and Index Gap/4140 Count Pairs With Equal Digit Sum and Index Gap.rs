// @desc see:https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/description/

impl Solution {
    pub fn count_pairs(nums: Vec<i32>, d: i32) -> i64 {
        let n = nums.len();
        let ds: Vec<usize> = nums
            .iter()
            .map(|&val| {
                let mut x = val;
                let mut sum = 0usize;
                while x > 0 {
                    sum += (x % 10) as usize;
                    x /= 10;
                }
                sum
            })
            .collect();

        let mut cnt = [0i64; 83];
        let mut ans = 0i64;
        let d = d as usize;
        for j in d..n {
            cnt[ds[j - d]] += 1;
            ans += cnt[ds[j]];
        }
        ans
    }
}
