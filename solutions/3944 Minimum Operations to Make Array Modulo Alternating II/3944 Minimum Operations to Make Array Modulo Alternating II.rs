// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-ii/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32) -> i64 {
        let k_us = k as usize;
        let mut cnt0 = vec![0i64; k_us];
        let mut cnt1 = vec![0i64; k_us];
        for (i, x) in nums.into_iter().enumerate() {
            let r = x.rem_euclid(k) as usize;
            if i & 1 == 1 {
                cnt1[r] += 1;
            } else {
                cnt0[r] += 1;
            }
        }

        let half = k_us / 2;
        let is_odd = (k_us & 1) == 1;

        let top2_dist = |cnt: &[i64]| -> (i64, usize, i64) {
            let mut total = 0i64;
            let mut dist0 = 0i64;
            for (i, &x) in cnt.iter().enumerate() {
                total += x;
                dist0 += x * (i.min(k_us - i) as i64);
            }
            let mut c: i64 = cnt[1..=half].iter().sum();

            let mut m1 = dist0;
            let mut id1 = 0usize;
            let mut m2 = i64::MAX;
            let mut prev = dist0;
            for i in 1..k_us {
                let mid_idx = (i + half) % k_us;
                let cur = prev - c + (total - c) - if is_odd { cnt[mid_idx] } else { 0 };
                c += cnt[mid_idx] - cnt[i];
                if cur < m1 {
                    m2 = m1;
                    m1 = cur;
                    id1 = i;
                } else if cur < m2 {
                    m2 = cur;
                }
                prev = cur;
            }
            (m1, id1, m2)
        };

        let (a1, ia1, a2) = top2_dist(&cnt0);
        let (b1, ib1, b2) = top2_dist(&cnt1);
        if ia1 != ib1 {
            a1 + b1
        } else {
            (a1 + b2).min(a2 + b1)
        }
    }
}
