// @desc see:https://leetcode.com/problems/number-of-ways-to-build-sturdy-brick-wall/description/

impl Solution {
    pub fn build_wall(height: i32, width: i32, bricks: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let height = height as usize;
        let mut res = Vec::new();
        let mut t = Vec::new();

        fn dfs(v: i32, width: i32, bricks: &[i32], t: &mut Vec<i32>, res: &mut Vec<Vec<i32>>) {
            if v > width {
                return;
            }
            if v == width {
                res.push(t.clone());
                return;
            }
            for &x in bricks {
                t.push(x);
                dfs(v + x, width, bricks, t, res);
                t.pop();
            }
        }

        fn check(a: &[i32], b: &[i32]) -> bool {
            let (mut s1, mut s2) = (a[0], b[0]);
            let (mut i, mut j) = (1, 1);
            while i < a.len() && j < b.len() {
                if s1 == s2 {
                    return false;
                }
                if s1 < s2 {
                    s1 += a[i];
                    i += 1;
                } else {
                    s2 += b[j];
                    j += 1;
                }
            }
            true
        }

        dfs(0, width, &bricks, &mut t, &mut res);
        let n = res.len();
        let mut g = vec![Vec::new(); n];
        for i in 0..n {
            if check(&res[i], &res[i]) {
                g[i].push(i);
            }
            for j in (i + 1)..n {
                if check(&res[i], &res[j]) {
                    g[i].push(j);
                    g[j].push(i);
                }
            }
        }
        let mut dp = vec![1i64; n];
        for _ in 1..height {
            let mut nxt = vec![0i64; n];
            for j in 0..n {
                for &k in &g[j] {
                    nxt[j] = (nxt[j] + dp[k]) % MOD;
                }
            }
            dp = nxt;
        }
        let mut ans = 0i64;
        for v in dp {
            ans = (ans + v) % MOD;
        }
        ans as i32
    }
}
