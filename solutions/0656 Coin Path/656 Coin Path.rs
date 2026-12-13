// @desc see:https://leetcode.com/problems/coin-path/description/

impl Solution {
    pub fn cheapest_jump(coins: Vec<i32>, max_jump: i32) -> Vec<i32> {
        let n = coins.len();
        if n == 0 || coins[n - 1] == -1 {
            return Vec::new();
        }
        const INF: i64 = 1 << 60;
        let mut f = vec![INF; n];
        f[n - 1] = coins[n - 1] as i64;
        let mj = max_jump as usize;
        for i in (0..n - 1).rev() {
            if coins[i] != -1 {
                let end = n.min(i + mj + 1);
                for j in (i + 1)..end {
                    f[i] = f[i].min(f[j] + coins[i] as i64);
                }
            }
        }
        if f[0] >= INF {
            return Vec::new();
        }
        let mut ans = Vec::new();
        let mut s = f[0];
        for i in 0..n {
            if f[i] == s {
                s -= coins[i] as i64;
                ans.push((i + 1) as i32);
            }
        }
        ans
    }
}
