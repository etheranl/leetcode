// @desc see:https://leetcode.com/problems/merge-operations-for-minimum-travel-time/description/

impl Solution {
    pub fn min_travel_time(_l: i32, n: i32, k: i32, position: Vec<i32>, time: Vec<i32>) -> i32 {
        let n = n as usize;
        let k_limit = k as usize;
        let mut s = vec![0i64; n];
        for i in 0..n - 1 {
            s[i + 1] = s[i] + time[i] as i64;
        }

        const INF: i64 = i64::MAX / 4;
        let mut f = vec![vec![vec![INF; k_limit + 1]; k_limit + 1]; n];
        for sz in 0..=k_limit {
            f[n - 1][sz][0] = 0;
        }

        for j in (0..=n - 2).rev() {
            for sz in 0..=k_limit.min(j) {
                let t = s[j + 1] - s[j - sz];
                for left_k in 0..=k_limit.min(n - 2 - j) {
                    let mut res = INF;
                    for nxt in (j + 1)..=(j + 1 + left_k) {
                        let r = f[nxt][nxt - j - 1][left_k - (nxt - j - 1)]
                            + (position[nxt] - position[j]) as i64 * t;
                        res = res.min(r);
                    }
                    f[j][sz][left_k] = res;
                }
            }
        }

        f[0][0][k_limit] as i32
    }
}
