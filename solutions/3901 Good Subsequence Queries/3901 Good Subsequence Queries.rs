// @desc see:https://leetcode.com/problems/good-subsequence-queries/description/

impl Solution {
    pub fn count_good_subseq(mut nums: Vec<i32>, p: i32, queries: Vec<Vec<i32>>) -> i32 {
        fn gcd(mut a: i32, mut b: i32) -> i32 {
            while b != 0 {
                let t = a % b;
                a = b;
                b = t;
            }
            a
        }

        struct SegTree {
            n: usize,
            tr: Vec<i32>,
        }

        impl SegTree {
            fn new(n: usize) -> Self {
                Self {
                    n,
                    tr: vec![0; 2 * n],
                }
            }

            fn modify(&mut self, mut i: usize, v: i32) {
                i += self.n;
                self.tr[i] = v;
                while i > 1 {
                    i >>= 1;
                    self.tr[i] = gcd(self.tr[i << 1], self.tr[i << 1 | 1]);
                }
            }

            fn query(&self, mut l: usize, mut r: usize) -> i32 {
                let mut res = 0;
                l += self.n;
                r += self.n;
                while l < r {
                    if l & 1 == 1 {
                        res = gcd(res, self.tr[l]);
                        l += 1;
                    }
                    if r & 1 == 1 {
                        r -= 1;
                        res = gcd(res, self.tr[r]);
                    }
                    l >>= 1;
                    r >>= 1;
                }
                res
            }
        }

        let n = nums.len();
        if n == 0 {
            return 0;
        }
        let mut tree = SegTree::new(n);
        let mut cnt = 0usize;
        for (i, &x) in nums.iter().enumerate() {
            if x % p == 0 {
                tree.modify(i, x);
                cnt += 1;
            }
        }

        let mut ans = 0;
        for q in queries {
            let idx = q[0] as usize;
            let val = q[1];
            if nums[idx] % p == 0 {
                tree.modify(idx, 0);
                cnt -= 1;
            }
            if val % p == 0 {
                tree.modify(idx, val);
                cnt += 1;
            }
            nums[idx] = val;

            if tree.tr[1] != p {
                continue;
            }
            if cnt < n || n > 6 {
                ans += 1;
                continue;
            }
            for i in 0..n {
                let left_g = tree.query(0, i);
                let right_g = tree.query(i + 1, n);
                if gcd(left_g, right_g) == p {
                    ans += 1;
                    break;
                }
            }
        }
        ans
    }
}
