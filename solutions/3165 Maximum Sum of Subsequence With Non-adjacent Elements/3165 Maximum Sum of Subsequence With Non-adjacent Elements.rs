// @desc see:https://leetcode.com/problems/maximum-sum-of-subsequence-with-non-adjacent-elements/description/

#[derive(Clone, Copy, Default)]
struct SegNode {
    s00: i64,
    s01: i64,
    s10: i64,
    s11: i64,
}

struct SegmentTree {
    n: usize,
    tr: Vec<SegNode>,
}

impl SegmentTree {
    fn new(nums: &[i32]) -> Self {
        let n = nums.len();
        let mut st = Self {
            n,
            tr: vec![SegNode::default(); n * 4],
        };
        st.build(1, 0, n - 1, nums);
        st
    }

    fn build(&mut self, u: usize, l: usize, r: usize, nums: &[i32]) {
        if l == r {
            self.tr[u].s11 = (nums[l] as i64).max(0);
            return;
        }
        let mid = (l + r) >> 1;
        self.build(u << 1, l, mid, nums);
        self.build(u << 1 | 1, mid + 1, r, nums);
        self.pushup(u);
    }

    fn pushup(&mut self, u: usize) {
        let left = self.tr[u << 1];
        let right = self.tr[u << 1 | 1];
        self.tr[u] = SegNode {
            s00: (left.s00 + right.s10).max(left.s01 + right.s00),
            s01: (left.s00 + right.s11).max(left.s01 + right.s01),
            s10: (left.s10 + right.s10).max(left.s11 + right.s00),
            s11: (left.s10 + right.s11).max(left.s11 + right.s01),
        };
    }

    fn modify(&mut self, u: usize, l: usize, r: usize, pos: usize, val: i32) {
        if l == r {
            self.tr[u].s11 = (val as i64).max(0);
            return;
        }
        let mid = (l + r) >> 1;
        if pos <= mid {
            self.modify(u << 1, l, mid, pos, val);
        } else {
            self.modify(u << 1 | 1, mid + 1, r, pos, val);
        }
        self.pushup(u);
    }
}

impl Solution {
    pub fn maximum_sum_subsequence(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut tree = SegmentTree::new(&nums);
        let mut ans = 0i64;
        for q in queries {
            tree.modify(1, 0, tree.n - 1, q[0] as usize, q[1]);
            ans = (ans + tree.tr[1].s11) % MOD;
        }
        ans as i32
    }
}
