// @desc see:https://leetcode.com/problems/separate-squares-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn separate_squares(squares: Vec<Vec<i32>>) -> f64 {
        #[derive(Clone, Copy)]
        struct Node {
            l: usize,
            r: usize,
            cnt: i32,
            length: i64,
        }

        struct SegmentTree {
            tr: Vec<Node>,
            nums: Vec<i64>,
        }

        impl SegmentTree {
            fn new(nums: Vec<i64>) -> Self {
                let n = nums.len() - 1;
                let mut tree = Self {
                    tr: vec![
                        Node {
                            l: 0,
                            r: 0,
                            cnt: 0,
                            length: 0
                        };
                        n * 4
                    ],
                    nums,
                };
                tree.build(1, 0, n - 1);
                tree
            }

            fn build(&mut self, u: usize, l: usize, r: usize) {
                self.tr[u].l = l;
                self.tr[u].r = r;
                if l != r {
                    let mid = (l + r) >> 1;
                    self.build(u << 1, l, mid);
                    self.build(u << 1 | 1, mid + 1, r);
                }
            }

            fn modify(&mut self, u: usize, l: usize, r: usize, k: i32) {
                if l > r {
                    return;
                }
                if self.tr[u].l >= l && self.tr[u].r <= r {
                    self.tr[u].cnt += k;
                } else {
                    let mid = (self.tr[u].l + self.tr[u].r) >> 1;
                    if l <= mid {
                        self.modify(u << 1, l, r, k);
                    }
                    if r > mid {
                        self.modify(u << 1 | 1, l, r, k);
                    }
                }
                self.pushup(u);
            }

            fn pushup(&mut self, u: usize) {
                if self.tr[u].cnt > 0 {
                    self.tr[u].length = self.nums[self.tr[u].r + 1] - self.nums[self.tr[u].l];
                } else if self.tr[u].l == self.tr[u].r {
                    self.tr[u].length = 0;
                } else {
                    self.tr[u].length = self.tr[u << 1].length + self.tr[u << 1 | 1].length;
                }
            }

            fn query(&self) -> i64 {
                self.tr[1].length
            }
        }

        let mut xs = Vec::with_capacity(squares.len() * 2);
        let mut segs = Vec::with_capacity(squares.len() * 2);
        for sq in &squares {
            let (x1, y1, l) = (sq[0] as i64, sq[1] as i64, sq[2] as i64);
            let (x2, y2) = (x1 + l, y1 + l);
            xs.push(x1);
            xs.push(x2);
            segs.push((y1, x1, x2, 1i32));
            segs.push((y2, x1, x2, -1i32));
        }

        segs.sort_unstable_by_key(|s| s.0);
        xs.sort_unstable();
        xs.dedup();

        let d: HashMap<i64, usize> = xs.iter().enumerate().map(|(i, &x)| (x, i)).collect();
        let mut tree = SegmentTree::new(xs);

        let mut area = 0.0f64;
        let mut y0 = 0i64;
        for &(y, x1, x2, k) in &segs {
            area += (y - y0) as f64 * tree.query() as f64;
            tree.modify(1, d[&x1], d[&x2] - 1, k);
            y0 = y;
        }

        let target = area / 2.0;
        area = 0.0;
        y0 = 0;
        for &(y, x1, x2, k) in &segs {
            let cur_len = tree.query() as f64;
            let t = (y - y0) as f64 * cur_len;
            if area + t >= target {
                if cur_len == 0.0 {
                    return y0 as f64;
                }
                return y0 as f64 + (target - area) / cur_len;
            }
            area += t;
            tree.modify(1, d[&x1], d[&x2] - 1, k);
            y0 = y;
        }
        0.0
    }
}
