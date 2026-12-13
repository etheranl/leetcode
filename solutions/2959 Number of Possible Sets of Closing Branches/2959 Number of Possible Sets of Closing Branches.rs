// @desc see:https://leetcode.com/problems/number-of-possible-sets-of-closing-branches/description/

impl Solution {
    pub fn number_of_sets(n: i32, max_distance: i32, roads: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut ans = 0;
        for mask in 0..(1usize << n) {
            let mut g = vec![vec![1 << 29; n]; n];
            for i in 0..n {
                g[i][i] = 0;
            }
            for e in &roads {
                let (u, v, w) = (e[0] as usize, e[1] as usize, e[2]);
                if (mask >> u) & 1 == 1 && (mask >> v) & 1 == 1 {
                    g[u][v] = g[u][v].min(w);
                    g[v][u] = g[v][u].min(w);
                }
            }
            for k in 0..n {
                if (mask >> k) & 1 == 1 {
                    for i in 0..n {
                        for j in 0..n {
                            g[i][j] = g[i][j].min(g[i][k] + g[k][j]);
                        }
                    }
                }
            }
            let mut ok = true;
            for i in 0..n {
                if (mask >> i) & 1 == 0 {
                    continue;
                }
                for j in 0..n {
                    if (mask >> j) & 1 == 1 && g[i][j] > max_distance {
                        ok = false;
                        break;
                    }
                }
                if !ok {
                    break;
                }
            }
            if ok {
                ans += 1;
            }
        }
        ans
    }
}
