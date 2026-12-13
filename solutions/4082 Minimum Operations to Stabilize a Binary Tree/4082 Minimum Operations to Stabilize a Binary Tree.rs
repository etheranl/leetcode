// @desc see:https://leetcode.com/problems/minimum-operations-to-stabilize-a-binary-tree/description/

use std::cell::RefCell;
use std::cmp::Reverse;
use std::collections::BinaryHeap;
use std::rc::Rc;

impl Solution {
    pub fn stabilize_binary_tree(root: Option<Rc<RefCell<TreeNode>>>) -> i64 {
        struct State {
            left: BinaryHeap<i64>,
            right: BinaryHeap<Reverse<i64>>,
            left_offset: i64,
            right_offset: i64,
            cost: i64,
        }

        fn add_left(state: &mut State, mut x: i64) {
            if let Some(&Reverse(top)) = state.right.peek() {
                let y = top + state.right_offset;
                if y < x {
                    state.right.pop();
                    state.cost += x - y;
                    state.right.push(Reverse(x - state.right_offset));
                    x = y;
                }
            }
            state.left.push(x - state.left_offset);
        }

        fn add_right(state: &mut State, mut x: i64) {
            if let Some(&top) = state.left.peek() {
                let y = top + state.left_offset;
                if y > x {
                    state.left.pop();
                    state.cost += y - x;
                    state.left.push(x - state.left_offset);
                    x = y;
                }
            }
            state.right.push(Reverse(x - state.right_offset));
        }

        fn merge(mut u: State, mut v: State) -> State {
            if u.left.len() < v.left.len() {
                std::mem::swap(&mut u, &mut v);
            }
            u.cost += v.cost;
            for x in v.left.into_vec() {
                add_left(&mut u, x + v.left_offset);
            }
            for Reverse(x) in v.right.into_vec() {
                add_right(&mut u, x + v.right_offset);
            }
            u
        }

        let Some(root) = root else {
            return 0;
        };

        let mut stk = vec![(root, false)];
        let mut dp: Vec<State> = Vec::new();

        while let Some((node, visited)) = stk.pop() {
            if !visited {
                let (left_child, right_child) = {
                    let b = node.borrow();
                    (b.left.clone(), b.right.clone())
                };
                stk.push((node, true));
                if let Some(r) = right_child {
                    stk.push((r, false));
                }
                if let Some(l) = left_child {
                    stk.push((l, false));
                }
                continue;
            }

            let (val, child_count) = {
                let b = node.borrow();
                (
                    b.val as i64,
                    usize::from(b.left.is_some()) + usize::from(b.right.is_some()),
                )
            };

            let mut state = State {
                left: BinaryHeap::from([val]),
                right: BinaryHeap::from([Reverse(val)]),
                left_offset: 0,
                right_offset: 0,
                cost: 0,
            };

            for _ in 0..child_count {
                let mut child = dp.pop().unwrap();
                child.left_offset -= 1;
                child.right_offset += 1;
                state = merge(state, child);
            }
            dp.push(state);
        }

        dp[0].cost
    }
}
