// @desc see:https://leetcode.com/problems/maximum-balanced-subsequence-sum/description/

struct BinaryIndexedTree {
    n: usize,
    c: Vec<i64>,
}

impl BinaryIndexedTree {
    fn new(n: usize) -> Self {
        Self {
            n,
            c: vec![i64::MIN / 4; n + 1],
        }
    }

    fn update(&mut self, mut x: usize, v: i64) {
        while x <= self.n {
            self.c[x] = self.c[x].max(v);
            x += x & x.wrapping_neg();
        }
    }

    fn query(&self, mut x: usize) -> i64 {
        let mut mx = i64::MIN / 4;
        while x > 0 {
            mx = mx.max(self.c[x]);
            x -= x & x.wrapping_neg();
        }
        mx
    }
}

impl Solution {
    pub fn max_balanced_subsequence_sum(nums: Vec<i32>) -> i64 {
        let mut arr: Vec<i64> = nums
            .iter()
            .enumerate()
            .map(|(i, &x)| x as i64 - i as i64)
            .collect();
        arr.sort_unstable();
        arr.dedup();
        let m = arr.len();
        let mut tree = BinaryIndexedTree::new(m);
        for (i, &x) in nums.iter().enumerate() {
            let j = arr.partition_point(|&v| v < x as i64 - i as i64) + 1;
            let v = tree.query(j).max(0) + x as i64;
            tree.update(j, v);
        }
        tree.query(m)
    }
}
