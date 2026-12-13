// @desc see:https://leetcode.com/problems/longest-special-path/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_special_path(edges: Vec<Vec<i32>>, nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let mut g = vec![Vec::new(); n];
        for e in &edges {
            let (x, y, w) = (e[0] as usize, e[1] as usize, e[2]);
            g[x].push((y, w));
            g[y].push((x, w));
        }

        struct State<'a> {
            g: &'a [Vec<(usize, i32)>],
            nums: &'a [i32],
            dis: Vec<i32>,
            last_depth: HashMap<i32, usize>,
            max_len: i32,
            min_nodes: i32,
        }

        fn dfs(st: &mut State<'_>, x: usize, fa: usize, mut top_depth: usize, last1: usize) {
            let color = st.nums[x];
            let last2 = *st.last_depth.get(&color).unwrap_or(&0);
            top_depth = top_depth.max(last1.min(last2));

            let length = *st.dis.last().unwrap() - st.dis[top_depth];
            let nodes = (st.dis.len() - top_depth) as i32;
            if length > st.max_len || (length == st.max_len && nodes < st.min_nodes) {
                st.max_len = length;
                st.min_nodes = nodes;
            }

            st.last_depth.insert(color, st.dis.len());
            for &(y, w) in &st.g[x] {
                if y != fa {
                    let next_dis = *st.dis.last().unwrap() + w;
                    st.dis.push(next_dis);
                    dfs(st, y, x, top_depth, last1.max(last2));
                    st.dis.pop();
                }
            }
            st.last_depth.insert(color, last2);
        }

        let mut st = State {
            g: &g,
            nums: &nums,
            dis: vec![0],
            last_depth: HashMap::new(),
            max_len: -1,
            min_nodes: 0,
        };
        dfs(&mut st, 0, usize::MAX, 0, 0);
        vec![st.max_len, st.min_nodes]
    }
}
