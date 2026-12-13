// @desc see:https://leetcode.com/problems/count-distinct-ways-to-form-target-from-two-strings/description/

impl Solution {
    pub fn interleave_characters(word1: String, word2: String, target: String) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let w1 = word1.as_bytes();
        let w2 = word2.as_bytes();
        let t = target.as_bytes();
        let (n, m1, m2) = (t.len(), w1.len(), w2.len());

        let mut f = vec![vec![vec![0i64; m2 + 2]; m1 + 2]; n + 1];
        for j in 1..m1 + 2 {
            for k in 1..m2 + 2 {
                f[0][j][k] = 1;
            }
        }

        for (i, &ch) in t.iter().enumerate() {
            for j in 0..=m1 {
                let start_k = (i + 1).saturating_sub(j);
                for k in start_k..=m2 {
                    let mut res = f[i + 1][j][k + 1] + f[i + 1][j + 1][k] - f[i + 1][j][k];
                    if j > 0 && w1[j - 1] == ch {
                        res += f[i][j][k + 1] - f[i][j][k];
                    }
                    if k > 0 && w2[k - 1] == ch {
                        res += f[i][j + 1][k] - f[i][j][k];
                    }
                    f[i + 1][j + 1][k + 1] = res.rem_euclid(MOD);
                }
            }
        }

        let ans = f[n][m1 + 1][m2 + 1] - f[n][m1 + 1][1] - f[n][1][m2 + 1];
        ans.rem_euclid(MOD) as i32
    }
}
