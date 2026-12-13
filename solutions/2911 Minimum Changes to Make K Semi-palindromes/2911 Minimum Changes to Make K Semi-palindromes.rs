// @desc see:https://leetcode.com/problems/minimum-changes-to-make-k-semi-palindromes/description/

impl Solution {
    pub fn minimum_changes(s: String, k: i32) -> i32 {
        const INF: i32 = 1 << 30;
        let s = s.as_bytes();
        let n = s.len();
        let k = k as usize;
        let mut g = vec![vec![INF; n + 1]; n + 1];
        for i in 1..=n {
            for j in i..=n {
                let m = j - i + 1;
                for d in 1..m {
                    if m % d == 0 {
                        let mut cnt = 0;
                        for l in 0..m {
                            let r = (m / d - 1 - l / d) * d + l % d;
                            if l >= r {
                                break;
                            }
                            if s[i - 1 + l] != s[i - 1 + r] {
                                cnt += 1;
                            }
                        }
                        g[i][j] = g[i][j].min(cnt);
                    }
                }
            }
        }
        let mut f = vec![vec![INF; k + 1]; n + 1];
        f[0][0] = 0;
        for i in 1..=n {
            for j in 1..=k {
                for h in 0..i.saturating_sub(1) {
                    f[i][j] = f[i][j].min(f[h][j - 1] + g[h + 1][i]);
                }
            }
        }
        f[n][k]
    }
}
