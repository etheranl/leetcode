// @desc see:https://leetcode.com/problems/minimum-operations-to-form-subset-sum-ii/description/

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
                    y *= 2;
                }

                let mut i = 1;
                let mut y = x / 2;
                while y > 0 {
                    let mut j = 0;
                    let mut z = y;
                    while z <= wi {
                        f[w] = f[w].min(f[w - z as usize] + i + j);
                        j += 1;
                        z *= 2;
                    }
                    i += 1;
                    y /= 2;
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
