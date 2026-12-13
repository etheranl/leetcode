// @desc see:https://leetcode.com/problems/multiply-two-polynomials/description/

impl Solution {
    pub fn multiply(poly1: Vec<i32>, poly2: Vec<i32>) -> Vec<i64> {
        if poly1.is_empty() || poly2.is_empty() {
            return Vec::new();
        }

        fn fft(a: &mut [(f64, f64)], invert: bool) {
            let n = a.len();
            let mut j = 0usize;
            for i in 1..n {
                let mut bit = n >> 1;
                while (j & bit) != 0 {
                    j ^= bit;
                    bit >>= 1;
                }
                j ^= bit;
                if i < j {
                    a.swap(i, j);
                }
            }

            let mut len = 2usize;
            while len <= n {
                let mut angle = 2.0 * std::f64::consts::PI / (len as f64);
                if invert {
                    angle = -angle;
                }
                let wlen = (angle.cos(), angle.sin());
                let half = len >> 1;
                for i in (0..n).step_by(len) {
                    let mut w = (1.0f64, 0.0f64);
                    for j in 0..half {
                        let u = a[i + j];
                        let b = a[i + j + half];
                        let v = (b.0 * w.0 - b.1 * w.1, b.0 * w.1 + b.1 * w.0);
                        a[i + j] = (u.0 + v.0, u.1 + v.1);
                        a[i + j + half] = (u.0 - v.0, u.1 - v.1);
                        w = (w.0 * wlen.0 - w.1 * wlen.1, w.0 * wlen.1 + w.1 * wlen.0);
                    }
                }
                len <<= 1;
            }

            if invert {
                let inv_n = 1.0 / (n as f64);
                for c in a.iter_mut() {
                    c.0 *= inv_n;
                    c.1 *= inv_n;
                }
            }
        }

        let m = poly1.len() + poly2.len() - 1;
        let n = m.next_power_of_two();
        let mut fa = vec![(0.0f64, 0.0f64); n];
        let mut fb = vec![(0.0f64, 0.0f64); n];
        for (i, &x) in poly1.iter().enumerate() {
            fa[i].0 = x as f64;
        }
        for (i, &x) in poly2.iter().enumerate() {
            fb[i].0 = x as f64;
        }

        fft(&mut fa, false);
        fft(&mut fb, false);
        for i in 0..n {
            let (ar, ai) = fa[i];
            let (br, bi) = fb[i];
            fa[i] = (ar * br - ai * bi, ar * bi + ai * br);
        }
        fft(&mut fa, true);

        (0..m).map(|i| fa[i].0.round() as i64).collect()
    }
}
