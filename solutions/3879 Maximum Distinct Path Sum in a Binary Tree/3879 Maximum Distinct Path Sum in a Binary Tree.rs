// @desc see:https://leetcode.com/problems/maximum-distinct-path-sum-in-a-binary-tree/description/

use std::cell::RefCell;
use std::collections::HashSet;
use std::rc::Rc;

impl Solution {
    pub fn max_sum(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        let mut vals = Vec::new();
        let mut adj: Vec<Vec<usize>> = Vec::new();

        fn build(
            node: &Option<Rc<RefCell<TreeNode>>>,
            parent: Option<usize>,
            vals: &mut Vec<i32>,
            adj: &mut Vec<Vec<usize>>,
        ) {
            let Some(rc) = node else { return };
            let id = vals.len();
            let borrow = rc.borrow();
            vals.push(borrow.val);
            adj.push(Vec::new());
            if let Some(p) = parent {
                adj[id].push(p);
                adj[p].push(id);
            }
            build(&borrow.left, Some(id), vals, adj);
            build(&borrow.right, Some(id), vals, adj);
        }

        build(&root, None, &mut vals, &mut adj);
        if vals.is_empty() {
            return 0;
        }

        fn dfs(
            u: usize,
            vals: &[i32],
            adj: &[Vec<usize>],
            vis: &mut HashSet<i32>,
        ) -> i32 {
            let v = vals[u];
            if !vis.insert(v) {
                return 0;
            }
            let mut best = 0;
            for &nxt in &adj[u] {
                best = best.max(dfs(nxt, vals, adj, vis));
            }
            vis.remove(&v);
            v + best
        }

        let mut vis = HashSet::new();
        let mut ans = i32::MIN;
        for i in 0..vals.len() {
            ans = ans.max(dfs(i, &vals, &adj, &mut vis));
        }
        ans
    }
}
