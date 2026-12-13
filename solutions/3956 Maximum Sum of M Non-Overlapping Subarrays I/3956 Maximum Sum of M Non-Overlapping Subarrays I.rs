// @desc see:https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-i/description/

use std::collections::VecDeque;

impl Solution {
    pub fn maximum_sum(nums: Vec<i32>, m: i32, l: i32, r: i32) -> i64 {
        let n = nums.len();
        let l_us = l as usize;
        let r_us = r as usize;
        let m64 = m as i64;

        let mut s = vec![0i64; n + 1];
        let mut pos_sum = 0i64;
        for (i, &x) in nums.iter().enumerate() {
            let x = x as i64;
            s[i + 1] = s[i] + x;
            if x > 0 {
                pos_sum += x;
            }
        }

        let less = |a: (i64, i64), b: (i64, i64)| a.0 < b.0 || (a.0 == b.0 && a.1 > b.1);

        let dp_without_limit = |k: i64| -> (i64, i64) {
            let mut f = vec![(0i64, 0i64); n + 1];
            let mut q: VecDeque<usize> = VecDeque::new();
            let mut res = (i64::MIN / 4, 0i64);

            for i in l_us..=n {
                let j = i - l_us;
                let v = (f[j].0 - s[j], f[j].1);
                while let Some(&back) = q.back() {
                    if less((f[back].0 - s[back], f[back].1), v) {
                        q.pop_back();
                    } else {
                        break;
                    }
                }
                q.push_back(j);

                let front = *q.front().unwrap();
                let choose = (f[front].0 - s[front] + s[i] - k, f[front].1 + 1);
                if less(res, choose) {
                    res = choose;
                }
                f[i] = if less(f[i - 1], choose) {
                    choose
                } else {
                    f[i - 1]
                };

                if *q.front().unwrap() + r_us <= i {
                    q.pop_front();
                }
            }
            res
        };

        let res0 = dp_without_limit(0);
        if res0.1 <= m64 {
            return res0.0;
        }

        let mut ans = 0i64;
        let mut lo = 1i64;
        let mut hi = pos_sum;
        while lo <= hi {
            let mid = lo + (hi - lo) / 2;
            let res = dp_without_limit(mid);
            if res.1 <= m64 {
                ans = res.0 + m64 * mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        ans
    }
}
