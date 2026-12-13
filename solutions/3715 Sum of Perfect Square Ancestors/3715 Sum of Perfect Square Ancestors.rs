// @desc see:https://leetcode.com/problems/sum-of-perfect-square-ancestors/description/

impl Solution {
    pub fn sum_of_ancestors(n: i32, edges: Vec<Vec<i32>>, nums: Vec<i32>) -> i64 {
        let n = n as usize;
        let m = (*nums.iter().max().unwrap_or(&1) as usize).max(1);
        let mut spf: Vec<usize> = (0..=m).collect();
        let mut i = 2;
        while i * i <= m {
            if spf[i] == i {
                let mut j = i * i;
                while j <= m {
                    if spf[j] == j {
                        spf[j] = i;
                    }
                    j += i;
                }
            }
            i += 1;
        }

        let shrink = |mut x: usize| -> usize {
            let mut res = 1;
            while x > 1 {
                let p = spf[x];
                let mut cnt = 0;
                while x % p == 0 {
                    x /= p;
                    cnt += 1;
                }
                if cnt % 2 == 1 {
                    res *= p;
                }
            }
            res
        };

        let vals: Vec<usize> = nums.into_iter().map(|x| shrink(x as usize)).collect();
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            g[u].push(v);
            g[v].push(u);
        }

        let mut freq = vec![0i64; m + 1];
        let mut ans = 0i64;
        let mut stk = vec![(0usize, usize::MAX, 0u8)];
        while let Some((u, fa, state)) = stk.pop() {
            if state == 0 {
                ans += freq[vals[u]];
                freq[vals[u]] += 1;
                stk.push((u, fa, 1));
                for &v in &g[u] {
                    if v != fa {
                        stk.push((v, u, 0));
                    }
                }
            } else {
                freq[vals[u]] -= 1;
            }
        }
        ans
    }
}
