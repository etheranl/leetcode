// @desc see:https://leetcode.com/problems/maximum-total-value/description/

impl Solution {
    pub fn max_total_value(value: Vec<i32>, decay: Vec<i32>, m: i32) -> i32 {
        const MOD: i128 = 1_000_000_007;
        let n = value.len();
        let m64 = m as i64;
        let mx = *value.iter().max().unwrap_or(&0) as i64;

        let count_at_least = |x: i64| -> i64 {
            let mut cnt = 0i64;
            for i in 0..n {
                let v = value[i] as i64;
                if v >= x {
                    cnt += (v - x) / decay[i] as i64 + 1;
                    if cnt > m64 {
                        return cnt;
                    }
                }
            }
            cnt
        };

        let sum_at_least = |x: i64| -> (i128, i64) {
            let mut sum = 0i128;
            let mut cnt = 0i64;
            for i in 0..n {
                let v = value[i] as i64;
                if v >= x {
                    let d = decay[i] as i64;
                    let t = (v - x) / d + 1;
                    cnt += t;
                    let first = v as i128;
                    let last = first - (d as i128) * (t as i128 - 1);
                    sum = (sum + ((first + last) * (t as i128)) / 2) % MOD;
                }
            }
            (sum, cnt)
        };

        if count_at_least(1) <= m64 {
            return sum_at_least(1).0 as i32;
        }

        let mut left = 2i64;
        let mut right = mx;
        while left <= right {
            let mid = left + (right - left) / 2;
            if count_at_least(mid) <= m64 {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        let (sum, cnt) = sum_at_least(left);
        ((sum + (m64 - cnt) as i128 * (left - 1) as i128) % MOD) as i32
    }
}
