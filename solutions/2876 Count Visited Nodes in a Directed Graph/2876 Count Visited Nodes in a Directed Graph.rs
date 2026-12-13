// @desc see:https://leetcode.com/problems/count-visited-nodes-in-a-directed-graph/description/

impl Solution {
    pub fn count_visited_nodes(edges: Vec<i32>) -> Vec<i32> {
        let n = edges.len();
        let mut ans = vec![0i32; n];
        let mut vis = vec![0i32; n];
        for i in 0..n {
            if ans[i] == 0 {
                let mut cnt = 0i32;
                let mut j = i;
                while vis[j] == 0 {
                    cnt += 1;
                    vis[j] = cnt;
                    j = edges[j] as usize;
                }
                let mut cycle = 0;
                let mut total = cnt + ans[j];
                if ans[j] == 0 {
                    cycle = cnt - vis[j] + 1;
                }
                j = i;
                while ans[j] == 0 {
                    ans[j] = total.max(cycle);
                    total -= 1;
                    j = edges[j] as usize;
                }
            }
        }
        ans
    }
}
