// @desc see:https://leetcode.com/problems/minimum-time-to-complete-all-deliveries/description/

impl Solution {
    pub fn minimum_time(d: Vec<i32>, r: Vec<i32>) -> i64 {
        fn gcd(mut a: i64, mut b: i64) -> i64 {
            while b != 0 {
                let t = a % b;
                a = b;
                b = t;
            }
            a
        }

        let d0 = d[0] as i64;
        let d1 = d[1] as i64;
        let r0 = r[0] as i64;
        let r1 = r[1] as i64;
        let l = (r0 as i128 / gcd(r0, r1) as i128) * r1 as i128;
        let total_d = d0 + d1;

        let mut left = total_d;
        let mut right = total_d * 2 + 2;
        while left <= right {
            let mid = left + (right - left) / 2;
            if mid - mid / r0 >= d0
                && mid - mid / r1 >= d1
                && (mid as i128 - (mid as i128) / l) >= total_d as i128
            {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        left
    }
}
