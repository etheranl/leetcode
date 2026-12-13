// @desc see:https://leetcode.com/problems/count-special-subsequences/description/

use std::collections::HashMap;

impl Solution {
    pub fn number_of_subsequences(nums: Vec<i32>) -> i64 {
        fn gcd(mut a: i32, mut b: i32) -> i32 {
            while b != 0 {
                let r = a % b;
                a = b;
                b = r;
            }
            a
        }

        let n = nums.len();
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        for r in 4..n.saturating_sub(2) {
            let c = nums[r];
            for s in (r + 2)..n {
                let d = nums[s];
                let g = gcd(c, d);
                let key = ((d / g) << 12) | (c / g);
                *cnt.entry(key).or_insert(0) += 1;
            }
        }

        let mut ans = 0i64;
        for q in 2..n.saturating_sub(4) {
            let b = nums[q];
            for p in 0..(q - 1) {
                let a = nums[p];
                let g = gcd(a, b);
                let key = ((a / g) << 12) | (b / g);
                ans += cnt.get(&key).copied().unwrap_or(0) as i64;
            }
            let c = nums[q + 2];
            for s in (q + 4)..n {
                let d = nums[s];
                let g = gcd(c, d);
                let key = ((d / g) << 12) | (c / g);
                if let Some(v) = cnt.get_mut(&key) {
                    *v -= 1;
                }
            }
        }
        ans
    }
}
