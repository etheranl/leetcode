// @desc see:https://leetcode.com/problems/count-k-th-roots-in-a-range/description/

impl Solution {
    pub fn count_kth_roots(l: i32, r: i32, k: i32) -> i32 {
        if k == 1 {
            return r - l + 1;
        }
        let l = l as i64;
        let r = r as i64;
        let mut ans = 0;
        for x in 0_i64.. {
            let mut y = 1_i64;
            for _ in 0..k {
                y = y.saturating_mul(x);
                if y > r {
                    break;
                }
            }
            if y > r {
                break;
            }
            if y >= l {
                ans += 1;
            }
        }
        ans
    }
}
