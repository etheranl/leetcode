// @desc see:https://leetcode.com/problems/is-array-a-preorder-of-some-binary-tree/description/

use std::collections::HashMap;

impl Solution {
    pub fn is_preorder(nodes: Vec<Vec<i32>>) -> bool {
        let mut g: HashMap<i32, Vec<i32>> = HashMap::new();
        for node in &nodes {
            g.entry(node[1]).or_default().push(node[0]);
        }

        fn dfs(
            i: i32,
            nodes: &[Vec<i32>],
            g: &HashMap<i32, Vec<i32>>,
            k: &mut usize,
        ) -> bool {
            if *k >= nodes.len() || i != nodes[*k][0] {
                return false;
            }
            *k += 1;
            if let Some(children) = g.get(&i) {
                for &j in children {
                    if !dfs(j, nodes, g, k) {
                        return false;
                    }
                }
            }
            true
        }

        let mut k = 0usize;
        dfs(nodes[0][0], &nodes, &g, &mut k) && k == nodes.len()
    }
}
