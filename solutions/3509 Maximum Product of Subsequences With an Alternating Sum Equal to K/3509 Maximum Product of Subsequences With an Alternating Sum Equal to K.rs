// @desc see:https://leetcode.com/problems/maximum-product-of-subsequences-with-an-alternating-sum-equal-to-k/description/

use std::collections::HashSet;

impl Solution {
    pub fn max_product(nums: Vec<i32>, k: i32, limit: i32) -> i32 {
        let total: i32 = nums.iter().sum();
        if k > total || k < -total {
            return -1;
        }

        let cap = limit + 1;
        let state_count = (2 * total as usize + 1) * 2;
        let mut dp: Vec<HashSet<i32>> = vec![HashSet::new(); state_count];
        let mut active: Vec<usize> = Vec::new();

        for x in nums {
            let mut pend: Vec<(usize, i32)> = Vec::new();
            for &key in &active {
                let p = (key & 1) as i32;
                let sum = (key >> 1) as i32 - total;
                let nsum = sum + if p == 0 { x } else { -x };
                let nkey = (((nsum + total) as usize) << 1) | ((p ^ 1) as usize);

                if x == 0 {
                    if !dp[nkey].contains(&0) {
                        pend.push((nkey, 0));
                    }
                } else {
                    let mut added_cap = false;
                    for &v in &dp[key] {
                        let prod = (v as i64) * (x as i64);
                        let nv = if prod > limit as i64 {
                            if added_cap {
                                continue;
                            }
                            added_cap = true;
                            cap
                        } else {
                            prod as i32
                        };
                        if !dp[nkey].contains(&nv) {
                            pend.push((nkey, nv));
                        }
                    }
                }
            }

            let single_key = (((x + total) as usize) << 1) | 1;
            if dp[single_key].is_empty() {
                active.push(single_key);
            }
            dp[single_key].insert(if x > limit { cap } else { x });

            for (nk, nv) in pend {
                if dp[nk].is_empty() {
                    active.push(nk);
                }
                dp[nk].insert(nv);
            }
        }

        let mut res = -1i32;
        for p in 0..2usize {
            let key = (((k + total) as usize) << 1) | p;
            for &v in &dp[key] {
                if v <= limit && v > res {
                    res = v;
                }
            }
        }

        res
    }
}
