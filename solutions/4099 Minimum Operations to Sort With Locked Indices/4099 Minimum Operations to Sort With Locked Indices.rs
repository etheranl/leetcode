// @desc see:https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, locked: Vec<i32>, k: i32) -> i32 {
        struct Bit {
            n: usize,
            c: Vec<i32>,
        }

        impl Bit {
            fn new(n: usize) -> Self {
                Self { n, c: vec![0; n + 1] }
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
        let mut bit = Bit::new(n);
        let mut inv = 0i32;
        for &x in nums.iter().rev() {
            let ux = x as usize;
            inv += bit.query(ux - 1);
            bit.update(ux, 1);
        }

        let (mut cnt, mut mx, mut j) = (0i32, 0i32, 0usize);
        for (i, &x) in nums.iter().enumerate() {
            mx = mx.max(x);
            if mx == i as i32 + 1 {
                if i > j {
                    for p in j..=i {
                        cnt += locked[p];
                    }
                }
                j = i + 1;
            }
        }

        if cnt > k {
            return -1;
        }
        cnt + inv
    }
}
