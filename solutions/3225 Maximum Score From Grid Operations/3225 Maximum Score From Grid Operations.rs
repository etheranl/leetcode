// @desc see:https://leetcode.com/problems/maximum-score-from-grid-operations/description/

impl Solution {
    pub fn maximum_score(grid: Vec<Vec<i32>>) -> i64 {
        let n = grid.len();
        const INF: i64 = i64::MIN / 2;
        let mut s = vec![vec![0i64; n + 1]; n];
        for j in 0..n {
            for i in 0..n {
                s[j][i + 1] = s[j][i] + grid[i][j] as i64;
            }
        }
        let mut f = vec![vec![INF; n + 1]; n + 1];
        for h in 0..=n {
            f[h][0] = 0;
        }
        for j in 0..n - 1 {
            let mut g = vec![vec![INF; n + 1]; n + 1];
            for h1 in 0..=n {
                let mut pre = vec![INF; n + 2];
                pre[0] = f[h1][0];
                for h2 in 1..=n {
                    pre[h2] = pre[h2 - 1].max(f[h1][h2]);
                }
                let mut suf = vec![INF; n + 2];
                for h2 in (0..=n).rev() {
                    let v = if f[h1][h2] != INF {
                        f[h1][h2] + (s[j][h2] - s[j][h1]).max(0)
                    } else {
                        INF
                    };
                    suf[h2] = suf[h2 + 1].max(v);
                }
                for hp in 0..=n {
                    let add = (s[j][hp] - s[j][h1]).max(0);
                    let v1 = if pre[hp] != INF { pre[hp] + add } else { INF };
                    g[hp][h1] = v1.max(suf[hp + 1]);
                }
            }
            f = g;
        }
        let mut ans = 0i64;
        for h1 in 0..=n {
            for h2 in 0..=n {
                if f[h1][h2] != INF {
                    ans = ans.max(f[h1][h2] + (s[n - 1][h2] - s[n - 1][h1]).max(0));
                }
            }
        }
        ans
    }
}
