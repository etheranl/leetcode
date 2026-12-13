// @desc see:https://leetcode.com/problems/count-subarrays-with-more-ones-than-zeros/description/

struct BinaryIndexedTree {
    n: usize,
    c: Vec<i64>,
}

impl BinaryIndexedTree {
    fn new(n: usize) -> Self {
        Self {
            n,
            c: vec![0; n + 1],
        }
    }

    fn update(&mut self, mut x: usize, v: i64) {
        while x <= self.n {
            self.c[x] += v;
            x += x & x.wrapping_neg();
        }
    }

    fn query(&self, mut x: usize) -> i64 {
        let mut s = 0;
        while x > 0 {
            s += self.c[x];
            x -= x & x.wrapping_neg();
        }
        s
    }
}

impl Solution {
    pub fn subarrays_with_more_zeros_than_ones(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = nums.len();
        let base = (n + 1) as isize;
        let mut tree = BinaryIndexedTree::new(n + n + 1);
        tree.update(base as usize, 1);
        let mut ans = 0i64;
        let mut s = 0isize;
        for x in nums {
            if x == 0 {
                s -= 1;
            } else {
                s += 1;
            }
            ans = (ans + tree.query((s - 1 + base) as usize)) % MOD;
            tree.update((s + base) as usize, 1);
        }
        ans as i32
    }
}
