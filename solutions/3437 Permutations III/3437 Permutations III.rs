// @desc see:https://leetcode.com/problems/permutations-iii/description/

impl Solution {
    pub fn permute(n: i32) -> Vec<Vec<i32>> {
        let n = n as usize;
        let mut vis = vec![false; n + 1];
        let mut t = vec![0i32; n];
        let mut ans = Vec::new();

        fn dfs(i: usize, n: usize, vis: &mut [bool], t: &mut [i32], ans: &mut Vec<Vec<i32>>) {
            if i == n {
                ans.push(t.to_vec());
                return;
            }
            for j in 1..=n {
                if !vis[j] && (i == 0 || (t[i - 1] % 2) != ((j as i32) % 2)) {
                    vis[j] = true;
                    t[i] = j as i32;
                    dfs(i + 1, n, vis, t, ans);
                    vis[j] = false;
                }
            }
        }

        dfs(0, n, &mut vis, &mut t, &mut ans);
        ans
    }
}
