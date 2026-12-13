// @desc see:https://leetcode.com/problems/closest-leaf-in-a-binary-tree/description/

use std::cell::RefCell;
use std::collections::VecDeque;
use std::rc::Rc;

impl Solution {
    pub fn find_closest_leaf(root: Option<Rc<RefCell<TreeNode>>>, k: i32) -> i32 {
        struct NodeInfo {
            val: i32,
            is_leaf: bool,
            adj: Vec<usize>,
        }

        fn build(
            node: &Option<Rc<RefCell<TreeNode>>>,
            parent: Option<usize>,
            nodes: &mut Vec<NodeInfo>,
        ) {
            let Some(rc) = node else { return; };
            let n = rc.borrow();
            let id = nodes.len();
            let is_leaf = n.left.is_none() && n.right.is_none();
            nodes.push(NodeInfo {
                val: n.val,
                is_leaf,
                adj: Vec::new(),
            });
            if let Some(p) = parent {
                nodes[id].adj.push(p);
                nodes[p].adj.push(id);
            }
            build(&n.left, Some(id), nodes);
            build(&n.right, Some(id), nodes);
        }

        let mut nodes = Vec::new();
        build(&root, None, &mut nodes);
        let Some(start) = nodes.iter().position(|n| n.val == k) else {
            return 0;
        };

        let mut vis = vec![false; nodes.len()];
        let mut q = VecDeque::new();
        vis[start] = true;
        q.push_back(start);

        while let Some(u) = q.pop_front() {
            if nodes[u].is_leaf {
                return nodes[u].val;
            }
            for &v in &nodes[u].adj {
                if !vis[v] {
                    vis[v] = true;
                    q.push_back(v);
                }
            }
        }

        0
    }
}
