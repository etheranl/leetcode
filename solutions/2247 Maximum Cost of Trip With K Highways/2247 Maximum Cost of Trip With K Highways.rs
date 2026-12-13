// @desc see:https://leetcode.com/problems/maximum-cost-of-trip-with-k-highways/description/

impl Solution {
    pub fn maximum_cost(n: i32, highways: Vec<Vec<i32>>, k: i32) -> i32 {
        let n = n as usize;
        let k = k as usize;
        if k >= n {
            return -1;
        }
        let mut g = vec![Vec::new(); n];
        for h in &highways {
            let (a, b, cost) = (h[0] as usize, h[1] as usize, h[2]);
            g[a].push((b, cost));
            g[b].push((a, cost));
        }
        const NEG_INF: i32 = i32::MIN / 2;
        let mut f = vec![vec![NEG_INF; n]; 1 << n];
        for i in 0..n {
            f[1 << i][i] = 0;
        }
        let mut ans = -1;
        for i in 0usize..(1 << n) {
            let ones = i.count_ones() as usize;
            for j in 0..n {
                if (i >> j) & 1 == 1 {
                    let prev_mask = i ^ (1 << j);
                    for &(h, cost) in &g[j] {
                        if (i >> h) & 1 == 1 {
                            f[i][j] = f[i][j].max(f[prev_mask][h] + cost);
                        }
                    }
                }
                if ones == k + 1 {
                    ans = ans.max(f[i][j]);
                }
            }
        }
        ans
    }
}
