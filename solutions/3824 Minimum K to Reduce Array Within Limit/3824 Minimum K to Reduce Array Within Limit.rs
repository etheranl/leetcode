// @desc see:https://leetcode.com/problems/minimum-k-to-reduce-array-within-limit/description/

impl Solution {
    pub fn minimum_k(nums: Vec<i32>) -> i32 {
        let check = |k: i64| -> bool {
            let mut t = 0i64;
            for &x in &nums {
                t += (x as i64 + k - 1) / k;
            }
            t <= k * k
        };

        let (mut l, mut r) = (1i64, 100_000i64);
        while l < r {
            let mid = (l + r) >> 1;
            if check(mid) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        l as i32
    }
}
