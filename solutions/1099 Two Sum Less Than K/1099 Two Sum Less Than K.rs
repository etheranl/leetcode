// @desc see:https://leetcode.com/problems/two-sum-less-than-k/description/

impl Solution {
    pub fn two_sum_less_than_k(mut a: Vec<i32>, k: i32) -> i32 {
        a.sort_unstable();
        let n = a.len();
        let mut l = 0;
        let mut r = n - 1;
        let mut res = -1;
        while l < r {
            let sum = a[l] + a[r];
            if sum < k {
                res = res.max(sum);
                l += 1;
            } else {
                r -= 1;
            }
        }
        res
    }
}
