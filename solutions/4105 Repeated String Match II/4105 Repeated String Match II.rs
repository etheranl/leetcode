// @desc see:https://leetcode.com/problems/repeated-string-match-ii/description/

impl Solution {
    pub fn repeated_string_match(a: String, b: String, x: i32, y: i32) -> bool {
        fn gcd(mut p: usize, mut q: usize) -> usize {
            while q != 0 {
                let t = p % q;
                p = q;
                q = t;
            }
            p
        }

        let ab = a.as_bytes();
        let bb = b.as_bytes();
        let (n, m) = (ab.len(), bb.len());
        let g = gcd(n, m);
        let total_a = n as i64 * x as i64;
        let total_b = m as i64 * y as i64;
        if total_a < total_b {
            return false;
        }

        let l = total_b.min((n + m - g) as i64) as usize;
        if l == 0 {
            return true;
        }
        let base_cnt = if l == n + m - g { g as i64 } else { n as i64 };
        let cnt = base_cnt.min(total_a - total_b + 1) as usize;
        let text_len = l + cnt - 1;

        let pat: Vec<u8> = (0..l).map(|i| bb[i % m]).collect();
        let mut lps = vec![-1isize; l];
        let mut j: isize = -1;
        for i in 1..l {
            while j >= 0 && pat[(j + 1) as usize] != pat[i] {
                j = lps[j as usize];
            }
            if pat[(j + 1) as usize] == pat[i] {
                j += 1;
            }
            lps[i] = j;
        }

        let mut j: isize = -1;
        for i in 0..text_len {
            let ch = ab[i % n];
            while j >= 0 && pat[(j + 1) as usize] != ch {
                j = lps[j as usize];
            }
            if pat[(j + 1) as usize] == ch {
                j += 1;
            }
            if (j + 1) as usize == l {
                return true;
            }
        }

        false
    }
}
