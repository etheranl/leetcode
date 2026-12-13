// @desc see:https://leetcode.com/problems/number-of-nodes-with-value-one/description/

impl Solution {
    pub fn number_of_nodes(n: i32, queries: Vec<i32>) -> i32 {
        let n = n as usize;
        let mut tree = vec![0i32; n + 1];
        let mut cnt = vec![0i32; n + 1];
        for v in queries {
            cnt[v as usize] += 1;
        }

        fn dfs(i: usize, n: usize, tree: &mut [i32]) {
            if i > n {
                return;
            }
            tree[i] ^= 1;
            dfs(i << 1, n, tree);
            dfs((i << 1) | 1, n, tree);
        }

        for i in 1..=n {
            if cnt[i] % 2 == 1 {
                dfs(i, n, &mut tree);
            }
        }
        tree.into_iter().sum()
    }
}
