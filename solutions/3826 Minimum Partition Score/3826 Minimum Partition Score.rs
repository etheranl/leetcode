// @desc see:https://leetcode.com/problems/minimum-partition-score/description/

impl Solution {
    pub fn min_partition_score(nums: Vec<i32>, k: i32) -> i64 {
        #[derive(Clone, Copy)]
        struct Vec2 {
            x: i128,
            y: i128,
        }
        impl Vec2 {
            fn sub(self, b: Self) -> Self {
                Self {
                    x: self.x - b.x,
                    y: self.y - b.y,
                }
            }
            fn dot(self, b: Self) -> i128 {
                self.x * b.x + self.y * b.y
            }
            fn det(self, b: Self) -> i128 {
                self.x * b.y - self.y * b.x
            }
        }

        let n = nums.len();
        let k = k as usize;
        let mut sum = vec![0i128; n + 1];
        for (i, &x) in nums.iter().enumerate() {
            sum[i + 1] = sum[i] + x as i128;
        }

        let mut f = vec![1i128 << 100; n + 1];
        f[0] = 0;

        for kk in 1..=k {
            let s0 = sum[kk - 1];
            let mut q = vec![Vec2 {
                x: s0,
                y: f[kk - 1] + s0 * s0 - s0,
            }];
            let mut head = 0;
            for i in kk..=(n - (k - kk)) {
                let s = sum[i];
                let p = Vec2 { x: -2 * s, y: 1 };
                while head + 1 < q.len() && p.dot(q[head]) >= p.dot(q[head + 1]) {
                    head += 1;
                }
                let v = Vec2 {
                    x: s,
                    y: f[i] + s * s - s,
                };
                f[i] = p.dot(q[head]) + s * s + s;
                while q.len() > head + 1
                    && q[q.len() - 1]
                        .sub(q[q.len() - 2])
                        .det(v.sub(q[q.len() - 1]))
                        <= 0
                {
                    q.pop();
                }
                q.push(v);
            }
        }

        (f[n] / 2) as i64
    }
}
