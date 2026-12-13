// @desc see:https://leetcode.com/problems/closest-fair-integer/description/

impl Solution {
    pub fn closest_fair(n: i32) -> i32 {
        let mut cur = n;
        loop {
            let mut a = 0;
            let mut b = 0;
            let mut t = cur;
            let mut k = 0u32;
            while t > 0 {
                if (t % 10) % 2 == 1 {
                    a += 1;
                } else {
                    b += 1;
                }
                k += 1;
                t /= 10;
            }
            if a == b {
                return cur;
            }
            if k % 2 == 1 {
                let x = 10i32.pow(k);
                let mut y = 0;
                for _ in 0..(k >> 1) {
                    y = y * 10 + 1;
                }
                return x + y;
            }
            cur += 1;
        }
    }
}
