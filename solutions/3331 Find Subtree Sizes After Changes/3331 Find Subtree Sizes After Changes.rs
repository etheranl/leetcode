// @desc see:https://leetcode.com/problems/find-subtree-sizes-after-changes/description/

impl Solution {
    pub fn find_subtree_sizes(parent: Vec<i32>, s: String) -> Vec<i32> {
        let s = s.as_bytes();
        let n = s.len();
        let mut g = vec![Vec::new(); n];
        for i in 1..n {
            g[parent[i] as usize].push(i);
        }

        let mut d: [Vec<usize>; 26] = Default::default();
        let mut ans = vec![0i32; n];
        let mut stack = vec![(0usize, -1isize, false)];

        while let Some((u, fa, visited)) = stack.pop() {
            let idx = (s[u] - b'a') as usize;
            if !visited {
                ans[u] = 1;
                d[idx].push(u);
                stack.push((u, fa, true));
                for &v in g[u].iter().rev() {
                    stack.push((v, u as isize, false));
                }
            } else {
                let k = if d[idx].len() > 1 {
                    d[idx][d[idx].len() - 2] as isize
                } else {
                    fa
                };
                if k != -1 {
                    ans[k as usize] += ans[u];
                }
                d[idx].pop();
            }
        }
        ans
    }
}
