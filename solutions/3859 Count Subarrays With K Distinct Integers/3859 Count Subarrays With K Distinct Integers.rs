// @desc see:https://leetcode.com/problems/count-subarrays-with-k-distinct-integers/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_subarrays(nums: Vec<i32>, k: i32, m: i32) -> i64 {
        let solve = |lim: usize| -> i64 {
            let mut cnt: HashMap<i32, i32> = HashMap::new();
            let mut ans = 0i64;
            let mut l = 0usize;
            let mut t = 0i32;

            for &x in &nums {
                let c = cnt.entry(x).or_insert(0);
                *c += 1;
                if *c == m {
                    t += 1;
                }

                while cnt.len() >= lim && t >= k {
                    let y = nums[l];
                    l += 1;
                    let cy = cnt.get_mut(&y).unwrap();
                    *cy -= 1;
                    if *cy == m - 1 {
                        t -= 1;
                    }
                    if *cy == 0 {
                        cnt.remove(&y);
                    }
                }
                ans += l as i64;
            }
            ans
        };

        let k_u = k as usize;
        solve(k_u) - solve(k_u + 1)
    }
}
