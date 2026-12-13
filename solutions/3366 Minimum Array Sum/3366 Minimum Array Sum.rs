// @desc see:https://leetcode.com/problems/minimum-array-sum/description/

impl Solution {
    pub fn min_array_sum(nums: Vec<i32>, k: i32, op1: i32, op2: i32) -> i32 {
        const INF: i32 = 1_000_000_000;
        let op1 = op1 as usize;
        let op2 = op2 as usize;
        let mut f = vec![vec![INF; op2 + 1]; op1 + 1];
        f[0][0] = 0;

        for x in nums {
            let mut nf = vec![vec![INF; op2 + 1]; op1 + 1];
            for j in 0..=op1 {
                for c in 0..=op2 {
                    let mut best = f[j][c] + x;
                    if j > 0 {
                        best = best.min(f[j - 1][c] + (x + 1) / 2);
                    }
                    if c > 0 && x >= k {
                        best = best.min(f[j][c - 1] + (x - k));
                    }
                    if j > 0 && c > 0 {
                        let y = (x + 1) / 2;
                        if y >= k {
                            best = best.min(f[j - 1][c - 1] + (y - k));
                        }
                        if x >= k {
                            best = best.min(f[j - 1][c - 1] + (x - k + 1) / 2);
                        }
                    }
                    nf[j][c] = best;
                }
            }
            f = nf;
        }

        let mut ans = INF;
        for row in f {
            for val in row {
                ans = ans.min(val);
            }
        }
        ans
    }
}
