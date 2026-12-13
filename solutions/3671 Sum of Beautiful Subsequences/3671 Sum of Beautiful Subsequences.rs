// @desc see:https://leetcode.com/problems/sum-of-beautiful-subsequences/description/

impl Solution {
    pub fn total_beauty(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let m = *nums.iter().max().unwrap_or(&0) as usize;
        if m == 0 {
            return 0;
        }

        let mut spf = vec![0usize; m + 1];
        for i in 2..=m {
            if spf[i] == 0 {
                spf[i] = i;
                if i * i <= m {
                    let mut j = i * i;
                    while j <= m {
                        if spf[j] == 0 {
                            spf[j] = i;
                        }
                        j += i;
                    }
                }
            }
        }

        let mut groups = vec![Vec::new(); m + 1];
        let mut divs = Vec::new();
        for &x in &nums {
            divs.clear();
            divs.push(1usize);
            let mut t = x as usize;
            while t > 1 {
                let p = spf[t];
                let mut cnt = 0;
                while t % p == 0 {
                    t /= p;
                    cnt += 1;
                }
                let cur_len = divs.len();
                let mut mul = p;
                for _ in 0..cnt {
                    for idx in 0..cur_len {
                        divs.push(divs[idx] * mul);
                    }
                    mul *= p;
                }
            }
            for &d in &divs {
                groups[d].push(x as usize);
            }
        }

        struct Fenwick {
            tree: Vec<i64>,
        }
        impl Fenwick {
            fn new(n: usize) -> Self {
                Self {
                    tree: vec![0; n + 1],
                }
            }
            fn update(&mut self, mut i: usize, val: i64) {
                while i < self.tree.len() {
                    self.tree[i] = (self.tree[i] + val) % 1_000_000_007;
                    i += i & i.wrapping_neg();
                }
            }
            fn pre(&self, mut i: usize) -> i64 {
                let mut res = 0i64;
                while i > 0 {
                    res += self.tree[i];
                    i &= i - 1;
                }
                res % 1_000_000_007
            }
        }

        let count_inc = |b: &[usize], g: usize| -> i64 {
            let mut t = Fenwick::new(m / g);
            let mut res = 0i64;
            for &x in b {
                let v = x / g;
                let cnt = (t.pre(v - 1) + 1) % MOD;
                res = (res + cnt) % MOD;
                t.update(v, cnt);
            }
            res
        };

        let mut f = vec![0i64; m + 1];
        let mut ans = 0i64;
        for i in (1..=m).rev() {
            if groups[i].is_empty() {
                continue;
            }
            let mut val = count_inc(&groups[i], i);
            let mut j = i * 2;
            while j <= m {
                val = (val - f[j]).rem_euclid(MOD);
                j += i;
            }
            f[i] = val;
            ans = (ans + val * (i as i64)) % MOD;
        }
        ans as i32
    }
}
