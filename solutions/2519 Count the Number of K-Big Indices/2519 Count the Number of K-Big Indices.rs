// @desc see:https://leetcode.com/problems/count-the-number-of-k-big-indices/description/

impl Solution {
    pub fn k_big_indices(nums: Vec<i32>, k: i32) -> i32 {
        struct Bit {
            n: usize,
            c: Vec<i32>,
        }
        impl Bit {
            fn new(n: usize) -> Self {
                Self {
                    n,
                    c: vec![0; n + 1],
                }
            }
            fn update(&mut self, mut x: usize, delta: i32) {
                while x <= self.n {
                    self.c[x] += delta;
                    x += x & x.wrapping_neg();
                }
            }
            fn query(&self, mut x: usize) -> i32 {
                let mut s = 0;
                while x > 0 {
                    s += self.c[x];
                    x -= x & x.wrapping_neg();
                }
                s
            }
        }

        let n = nums.len();
        let mut tree1 = Bit::new(n);
        let mut tree2 = Bit::new(n);
        for &v in &nums {
            tree2.update(v as usize, 1);
        }
        let mut ans = 0;
        for &v in &nums {
            let v = v as usize;
            tree2.update(v, -1);
            if tree1.query(v - 1) >= k && tree2.query(v - 1) >= k {
                ans += 1;
            }
            tree1.update(v, 1);
        }
        ans
    }
}
