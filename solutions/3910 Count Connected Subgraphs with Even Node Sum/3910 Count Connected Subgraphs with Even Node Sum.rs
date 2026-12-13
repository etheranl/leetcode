// @desc see:https://leetcode.com/problems/count-connected-subgraphs-with-even-node-sum/description/

impl Solution {
    pub fn even_sum_subgraphs(nums: Vec<i32>, edges: Vec<Vec<i32>>) -> i32 {
        let n = nums.len();
        let mut g = vec![0usize; n];
        for e in edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            g[u] |= 1 << v;
            g[v] |= 1 << u;
        }

        fn dfs(u: usize, g: &[usize], vis: &mut usize) {
            *vis |= 1 << u;
            let mut rem = g[u] & !*vis;
            while rem != 0 {
                let v = rem.trailing_zeros() as usize;
                if (*vis >> v) & 1 == 0 {
                    dfs(v, g, vis);
                }
                rem &= rem - 1;
            }
        }

        let m = (1usize << n) - 1;
        let mut ans = 0;
        for sub in 1..=m {
            let mut s = 0_i64;
            for i in 0..n {
                if (sub >> i) & 1 == 1 {
                    s += nums[i] as i64;
                }
            }
            if s % 2 != 0 {
                continue;
            }
            let mut vis = m ^ sub;
            let start = sub.trailing_zeros() as usize;
            dfs(start, &g, &mut vis);
            if vis == m {
                ans += 1;
            }
        }
        ans
    }
}
