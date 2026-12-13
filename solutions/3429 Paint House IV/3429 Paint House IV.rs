// @desc see:https://leetcode.com/problems/paint-house-iv/description/

impl Solution {
    pub fn min_cost(n: i32, cost: Vec<Vec<i32>>) -> i64 {
        let n = n as usize;
        let l = cost[0].len();
        let mut dp = vec![vec![0i64; l]; l];
        let half = n / 2;

        for k in 0..half {
            let mut new_dp = vec![vec![i64::MAX / 2; l]; l];
            let ck1 = &cost[k];
            let ck2 = &cost[n - 1 - k];
            for i in 0..l {
                for j in 0..l {
                    if i == j {
                        continue;
                    }
                    let base = dp[i][j];
                    for ni in 0..l {
                        if ni == i {
                            continue;
                        }
                        let c1 = base + ck1[ni] as i64;
                        for nj in 0..l {
                            if nj == j || ni == nj {
                                continue;
                            }
                            let val = c1 + ck2[nj] as i64;
                            if val < new_dp[ni][nj] {
                                new_dp[ni][nj] = val;
                            }
                        }
                    }
                }
            }
            dp = new_dp;
        }

        let mut ans = i64::MAX;
        for i in 0..l {
            for j in 0..l {
                if i != j {
                    ans = ans.min(dp[i][j]);
                }
            }
        }
        ans
    }
}
