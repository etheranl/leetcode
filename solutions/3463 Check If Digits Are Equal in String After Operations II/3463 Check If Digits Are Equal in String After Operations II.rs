// @desc see:https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-ii/description/

impl Solution {
    pub fn has_same_digits(s: String) -> bool {
        fn binomial_mod2(k: usize, n: usize) -> usize {
            if (k & n) == k { 1 } else { 0 }
        }

        fn binomial_mod5(mut k: usize, mut n: usize) -> usize {
            const PASCAL: [[usize; 5]; 5] = [
                [1, 0, 0, 0, 0],
                [1, 1, 0, 0, 0],
                [1, 2, 1, 0, 0],
                [1, 3, 3, 1, 0],
                [1, 4, 1, 4, 1],
            ];
            if k > n {
                return 0;
            }
            let mut res = 1;
            while k > 0 || n > 0 {
                let ki = k % 5;
                let ni = n % 5;
                if ki > ni {
                    return 0;
                }
                res = (res * PASCAL[ni][ki]) % 5;
                k /= 5;
                n /= 5;
            }
            res
        }

        fn binomial_mod10(k: usize, n: usize) -> usize {
            let m2 = binomial_mod2(k, n);
            let m5 = binomial_mod5(k, n);
            (5 * m2 + 6 * m5) % 10
        }

        let b = s.as_bytes();
        let n = b.len();
        let (mut sum1, mut sum2) = (0usize, 0usize);
        for i in 0..=n - 2 {
            let coeff = binomial_mod10(i, n - 2);
            sum1 = (sum1 + coeff * (b[i] - b'0') as usize) % 10;
            sum2 = (sum2 + coeff * (b[i + 1] - b'0') as usize) % 10;
        }
        sum1 == sum2
    }
}
