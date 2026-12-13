// @desc see:https://leetcode.com/problems/longest-balanced-subarray-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_balanced(nums: Vec<i32>) -> i32 {
        #[derive(Clone, Default)]
        struct Node {
            l: usize,
            r: usize,
            mn: i32,
            mx: i32,
            lazy: i32,
        }

        struct SegmentTree {
            tr: Vec<Node>,
        }

        impl SegmentTree {
            fn new(n: usize) -> Self {
                let mut st = Self {
                    tr: vec![Node::default(); (n + 1) * 4],
                };
                st.build(1, 0, n);
                st
            }

            fn build(&mut self, u: usize, l: usize, r: usize) {
                self.tr[u] = Node {
                    l,
                    r,
                    mn: 0,
                    mx: 0,
                    lazy: 0,
                };
                if l == r {
                    return;
                }
                let mid = (l + r) >> 1;
                self.build(u << 1, l, mid);
                self.build(u << 1 | 1, mid + 1, r);
            }

            fn apply(&mut self, u: usize, v: i32) {
                self.tr[u].mn += v;
                self.tr[u].mx += v;
                self.tr[u].lazy += v;
            }

            fn pushup(&mut self, u: usize) {
                self.tr[u].mn = self.tr[u << 1].mn.min(self.tr[u << 1 | 1].mn);
                self.tr[u].mx = self.tr[u << 1].mx.max(self.tr[u << 1 | 1].mx);
            }

            fn pushdown(&mut self, u: usize) {
                let v = self.tr[u].lazy;
                if v != 0 {
                    self.apply(u << 1, v);
                    self.apply(u << 1 | 1, v);
                    self.tr[u].lazy = 0;
                }
            }

            fn modify(&mut self, u: usize, l: usize, r: usize, v: i32) {
                if self.tr[u].l >= l && self.tr[u].r <= r {
                    self.apply(u, v);
                    return;
                }
                self.pushdown(u);
                let mid = (self.tr[u].l + self.tr[u].r) >> 1;
                if l <= mid {
                    self.modify(u << 1, l, r, v);
                }
                if r > mid {
                    self.modify(u << 1 | 1, l, r, v);
                }
                self.pushup(u);
            }

            fn query(&mut self, u: usize, target: i32) -> usize {
                if self.tr[u].l == self.tr[u].r {
                    return self.tr[u].l;
                }
                self.pushdown(u);
                let left = u << 1;
                let right = u << 1 | 1;
                if self.tr[left].mn <= target && target <= self.tr[left].mx {
                    self.query(left, target)
                } else {
                    self.query(right, target)
                }
            }
        }

        let n = nums.len();
        let mut st = SegmentTree::new(n);
        let mut last = HashMap::new();
        let mut now = 0i32;
        let mut ans = 0usize;

        for (idx, &x) in nums.iter().enumerate() {
            let i = idx + 1;
            let det = if x & 1 == 1 { 1 } else { -1 };
            if let Some(&pos) = last.get(&x) {
                st.modify(1, pos, n, -det);
                now -= det;
            }
            last.insert(x, i);
            st.modify(1, i, n, det);
            now += det;

            let pos = st.query(1, now);
            ans = ans.max(i - pos);
        }
        ans as i32
    }
}
