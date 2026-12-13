// @desc see:https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-ii/description/

use std::f64::consts::PI;

impl Solution {
    fn fft(a: &mut [(f64, f64)], inv: bool) {
        let n = a.len();
        let mut j = 0usize;
        for i in 1..n {
            let mut bit = n >> 1;
            while j & bit != 0 {
                j ^= bit;
                bit >>= 1;
            }
            j ^= bit;
            if i < j {
                a.swap(i, j);
            }
        }

        let mut length = 2;
        while length <= n {
            let mut ang = 2.0 * PI / length as f64;
            if inv {
                ang = -ang;
            }
            let wlen = (ang.cos(), ang.sin());
            let half = length >> 1;
            for i in (0..n).step_by(length) {
                let mut w = (1.0_f64, 0.0_f64);
                for k in 0..half {
                    let x = i + k;
                    let y = x + half;
                    let u = a[x];
                    let v = (a[y].0 * w.0 - a[y].1 * w.1, a[y].0 * w.1 + a[y].1 * w.0);
                    a[x] = (u.0 + v.0, u.1 + v.1);
                    a[y] = (u.0 - v.0, u.1 - v.1);
                    w = (w.0 * wlen.0 - w.1 * wlen.1, w.0 * wlen.1 + w.1 * wlen.0);
                }
            }
            length <<= 1;
        }

        if inv {
            let nf = n as f64;
            for c in a.iter_mut() {
                c.0 /= nf;
                c.1 /= nf;
            }
        }
    }

    pub fn min_operations(s: String) -> i32 {
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut size = 1usize;
        while size < 2 * n {
            size <<= 1;
        }

        let nums: Vec<usize> = bytes.iter().map(|&b| (b - b'a') as usize).collect();
        let mut cost = [0.0_f64; 26];
        for t in 0..26 {
            for z in 0..26 {
                let d = z.min(26 - z);
                cost[t] += d as f64 * (-2.0 * PI * (t * z) as f64 / 26.0).cos();
            }
        }

        let mut dp = vec![0.0_f64; n];
        let mut a = vec![(0.0_f64, 0.0_f64); size];
        let mut b = vec![(0.0_f64, 0.0_f64); size];

        for t in 0..14 {
            let theta = 2.0 * PI * t as f64 / 26.0;
            for i in 0..n {
                let angle = theta * nums[i] as f64;
                a[i] = (angle.cos(), angle.sin());
            }
            a[n..size].fill((0.0, 0.0));

            Self::fft(&mut a, false);

            for i in 0..size {
                let x = a[i];
                let yr = a[(size - i) & (size - 1)];
                let y = (yr.0, -yr.1);
                let prod = (x.0 * y.0 - x.1 * y.1, x.0 * y.1 + x.1 * y.0);
                b[i] = (prod.0, -prod.1);
            }

            Self::fft(&mut b, false);

            let mult = if t == 0 || t == 13 { 1.0 } else { 2.0 };
            let factor = mult * cost[t] / size as f64;
            for c in 0..n {
                dp[c] += factor * (b[c].0 + b[c + n].0);
            }
        }

        let mut ans = i64::MAX;
        for k in 0..n {
            let c = (2 * k + n - 1) % n;
            let d = (dp[c] / 52.0).round() as i64;
            ans = ans.min(k as i64 + d);
        }

        ans as i32
    }
}
