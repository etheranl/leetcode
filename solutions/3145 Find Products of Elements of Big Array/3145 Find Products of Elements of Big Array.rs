// @desc see:https://leetcode.com/problems/find-products-of-elements-of-big-array/description/

impl Solution {
    pub fn find_products_of_elements(queries: Vec<Vec<i64>>) -> Vec<i32> {
        const M: usize = 50;
        let mut cnt = [0i64; M + 1];
        let mut s = [0i64; M + 1];
        let mut p = 1i64;
        for i in 1..=M {
            cnt[i] = cnt[i - 1] * 2 + p;
            s[i] = s[i - 1] * 2 + p * (i as i64 - 1);
            p *= 2;
        }

        let num_idx_and_sum = |mut x: i64| -> (i64, i64) {
            let (mut idx, mut total_sum) = (0i64, 0i64);
            while x > 0 {
                let i = (63 - (x as u64).leading_zeros()) as usize;
                idx += cnt[i];
                total_sum += s[i];
                x -= 1i64 << i;
                total_sum += (x + 1) * (i as i64);
                idx += x + 1;
            }
            (idx, total_sum)
        };

        let f = |i: i64| -> i64 {
            let (mut l, mut r) = (0i64, 1i64 << M);
            while l < r {
                let mid = (l + r + 1) >> 1;
                let (idx, _) = num_idx_and_sum(mid);
                if idx < i {
                    l = mid;
                } else {
                    r = mid - 1;
                }
            }
            let (idx, mut total_sum) = num_idx_and_sum(l);
            let rem = i - idx;
            let mut x = l + 1;
            for _ in 0..rem {
                total_sum += x.trailing_zeros() as i64;
                x &= x - 1;
            }
            total_sum
        };

        let qpow = |mut a: i64, mut n: i64, m: i64| -> i64 {
            let mut ans = 1 % m;
            a %= m;
            while n > 0 {
                if n & 1 == 1 {
                    ans = (ans * a) % m;
                }
                a = (a * a) % m;
                n >>= 1;
            }
            ans
        };

        queries
            .into_iter()
            .map(|q| {
                let (left, right, m) = (q[0], q[1], q[2]);
                let power = f(right + 1) - f(left);
                qpow(2, power, m) as i32
            })
            .collect()
    }
}
