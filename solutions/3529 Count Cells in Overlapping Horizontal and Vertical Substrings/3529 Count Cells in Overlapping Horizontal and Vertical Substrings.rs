// @desc see:https://leetcode.com/problems/count-cells-in-overlapping-horizontal-and-vertical-substrings/description/

impl Solution {
    pub fn count_cells(grid: Vec<Vec<char>>, pattern: String) -> i32 {
        fn calc_pi(pat: &[u8]) -> Vec<usize> {
            let mut pi = vec![0usize; pat.len()];
            let mut m = 0usize;
            for i in 1..pat.len() {
                let b = pat[i];
                while m > 0 && pat[m] != b {
                    m = pi[m - 1];
                }
                if pat[m] == b {
                    m += 1;
                }
                pi[i] = m;
            }
            pi
        }

        fn kmp_search(text: &[u8], pat: &[u8], pi: &[usize]) -> Vec<i32> {
            let n = text.len();
            let mut diff = vec![0i32; n + 1];
            let mut m = 0usize;
            for (i, &b) in text.iter().enumerate() {
                while m > 0 && pat[m] != b {
                    m = pi[m - 1];
                }
                if pat[m] == b {
                    m += 1;
                }
                if m == pi.len() {
                    diff[i + 1 - pi.len()] += 1;
                    diff[i + 1] -= 1;
                    m = pi[m - 1];
                }
            }
            for i in 1..n {
                diff[i] += diff[i - 1];
            }
            diff.truncate(n);
            diff
        }

        let m = grid.len();
        let n = grid[0].len();
        let mut h_text = Vec::with_capacity(m * n);
        for row in &grid {
            for &ch in row {
                h_text.push(ch as u8);
            }
        }
        let mut v_text = Vec::with_capacity(m * n);
        for j in 0..n {
            for row in &grid {
                v_text.push(row[j] as u8);
            }
        }

        let pat = pattern.as_bytes();
        let pi = calc_pi(pat);
        let in_h = kmp_search(&h_text, pat, &pi);
        let in_v = kmp_search(&v_text, pat, &pi);

        let mut ans = 0i32;
        for i in 0..(m * n) {
            if in_h[i] > 0 && in_v[(i % n) * m + (i / n)] > 0 {
                ans += 1;
            }
        }
        ans
    }
}
