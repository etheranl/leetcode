// @desc see:https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/description/

impl Solution {
    pub fn longest_good_subsequence(nums: Vec<i32>) -> i32 {
        fn mod_pow(base: u64, mut exp: u64, m: u64) -> u64 {
            let mut res = 1u128;
            let m128 = m as u128;
            let mut b128 = (base % m) as u128;
            while exp > 0 {
                if exp & 1 == 1 {
                    res = (res * b128) % m128;
                }
                b128 = (b128 * b128) % m128;
                exp >>= 1;
            }
            res as u64
        }

        fn is_prime(x: u64) -> bool {
            if x < 2 {
                return false;
            }
            const SMALL: [u64; 10] = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
            for &p in &SMALL {
                if x == p {
                    return true;
                }
                if x % p == 0 {
                    return false;
                }
            }
            if x < 961 {
                return true;
            }
            let mut d = x - 1;
            let mut s = 0u32;
            while d & 1 == 0 {
                d >>= 1;
                s += 1;
            }
            for &a in &[2u64, 7, 61] {
                let mut v = mod_pow(a, d, x);
                if v == 1 || v == x - 1 {
                    continue;
                }
                let mut comp = true;
                for _ in 1..s {
                    v = ((v as u128 * v as u128) % x as u128) as u64;
                    if v == x - 1 {
                        comp = false;
                        break;
                    }
                }
                if comp {
                    return false;
                }
            }
            true
        }

        let mut buckets: Vec<Vec<i32>> = vec![Vec::new(), Vec::new()];
        let mut max_len = 0usize;

        for &x in &nums {
            let mut best = 1usize;
            for len in (1..=max_len).rev() {
                if buckets[len]
                    .iter()
                    .any(|&y| is_prime((x as i64 - y as i64).unsigned_abs()))
                {
                    best = len + 1;
                    break;
                }
            }
            if best > max_len {
                max_len = best;
                while buckets.len() <= best {
                    buckets.push(Vec::new());
                }
            }
            buckets[best].push(x);
        }

        max_len as i32
    }
}
