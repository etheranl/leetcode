// @desc see:https://leetcode.com/problems/minimum-operations-to-form-subset-sum-i/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, sum: i32) -> i32 {
        const INF: i32 = 1_000_000_000;
        let sum = sum as usize;
        let mut f = vec![INF; sum + 1];
        f[0] = 0;

        for x in nums {
            let x = x as i64;
            for w in (0..=sum).rev() {
                let wi = w as i64;
                let mut i = 0;
                let mut y = x;
                while y <= wi {
                    f[w] = f[w].min(f[w - y as usize] + i);
                    i += 1;
                    y <<= 1;
                }

                let mut i = 1;
                let mut y = x >> 1;
                while y > 0 {
                    if y <= wi {
                        f[w] = f[w].min(f[w - y as usize] + i);
                    }
                    i += 1;
                    y >>= 1;
                }
            }
        }

        if f[sum] >= INF {
            -1
        } else {
            f[sum]
        }
    }
}
