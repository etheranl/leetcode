// @desc see:https://leetcode.com/problems/maximum-profit-from-trading-stocks-with-discounts/description/

impl Solution {
    pub fn max_profit(
        n: i32,
        present: Vec<i32>,
        future: Vec<i32>,
        hierarchy: Vec<Vec<i32>>,
        budget: i32,
    ) -> i32 {
        let n = n as usize;
        let budget = budget as usize;
        let mut g = vec![Vec::new(); n + 1];
        for e in &hierarchy {
            g[e[0] as usize].push(e[1] as usize);
        }

        fn dfs(
            u: usize,
            g: &[Vec<usize>],
            present: &[i32],
            future: &[i32],
            budget: usize,
        ) -> Vec<[i32; 2]> {
            let mut nxt = vec![[0i32; 2]; budget + 1];
            for &v in &g[u] {
                let fv = dfs(v, g, present, future, budget);
                for j in (0..=budget).rev() {
                    for jv in 0..=j {
                        nxt[j][0] = nxt[j][0].max(nxt[j - jv][0] + fv[jv][0]);
                        nxt[j][1] = nxt[j][1].max(nxt[j - jv][1] + fv[jv][1]);
                    }
                }
            }

            let mut f = vec![[0i32; 2]; budget + 1];
            let price = future[u - 1];
            for j in 0..=budget {
                for pre in 0..2 {
                    let cost = present[u - 1] / (pre as i32 + 1);
                    if j >= cost as usize {
                        let buy_profit = nxt[j - cost as usize][1] + (price - cost);
                        f[j][pre] = nxt[j][0].max(buy_profit);
                    } else {
                        f[j][pre] = nxt[j][0];
                    }
                }
            }
            f
        }

        dfs(1, &g, &present, &future, budget)[budget][0]
    }
}
