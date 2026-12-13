// @desc see:https://leetcode.com/problems/pour-water-between-buckets-to-make-water-levels-equal/description/

impl Solution {
    pub fn equalize_water(buckets: Vec<i32>, loss: i32) -> f64 {
        let check = |v: f64| -> bool {
            let mut a = 0.0f64;
            let mut b = 0.0f64;
            let factor = 100.0 / (100 - loss) as f64;
            for &x in &buckets {
                let x = x as f64;
                if x >= v {
                    a += x - v;
                } else {
                    b += (v - x) * factor;
                }
            }
            a >= b
        };

        let mut l = 0.0f64;
        let mut r = *buckets.iter().max().unwrap_or(&0) as f64;
        while r - l > 1e-5 {
            let mid = (l + r) / 2.0;
            if check(mid) {
                l = mid;
            } else {
                r = mid;
            }
        }
        l
    }
}
