// @desc see:https://leetcode.com/problems/check-if-dfs-strings-are-palindromes/description/

impl Solution {
    pub fn find_answer(parent: Vec<i32>, s: String) -> Vec<bool> {
        let s = s.as_bytes();
        let n = s.len();
        let mut g = vec![Vec::new(); n];
        for i in 1..n {
            g[parent[i] as usize].push(i);
        }

        let mut dfs_str = Vec::with_capacity(n);
        let mut pos = vec![(0usize, 0usize); n];
        let mut stack = vec![(0usize, false)];
        while let Some((u, visited)) = stack.pop() {
            if !visited {
                pos[u].0 = dfs_str.len();
                stack.push((u, true));
                for &v in g[u].iter().rev() {
                    stack.push((v, false));
                }
            } else {
                dfs_str.push(s[u]);
                pos[u].1 = dfs_str.len();
            }
        }

        struct Hashing {
            p: Vec<i64>,
            h: Vec<i64>,
            m: i64,
        }

        impl Hashing {
            fn new(word: &[u8], base: i64, m: i64) -> Self {
                let n = word.len();
                let mut p = vec![0i64; n + 1];
                let mut h = vec![0i64; n + 1];
                p[0] = 1;
                for i in 1..=n {
                    p[i] = p[i - 1] * base % m;
                    h[i] = (h[i - 1] * base + word[i - 1] as i64) % m;
                }
                Self { p, h, m }
            }

            fn query(&self, l: usize, len: usize) -> i64 {
                (self.h[l + len] - self.h[l] * self.p[len] % self.m + self.m) % self.m
            }
        }

        const BASE: i64 = 13331;
        const MOD: i64 = 998_244_353;
        let h1 = Hashing::new(&dfs_str, BASE, MOD);
        dfs_str.reverse();
        let h2 = Hashing::new(&dfs_str, BASE, MOD);

        pos.into_iter()
            .map(|(l, r)| {
                let half = (r - l) / 2;
                h1.query(l, half) == h2.query(n - r, half)
            })
            .collect()
    }
}
