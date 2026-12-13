// @desc see:https://leetcode.com/problems/count-number-of-trapezoids-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_trapezoids(points: Vec<Vec<i32>>) -> i32 {
        fn gcd(mut a: i64, mut b: i64) -> i64 {
            while b != 0 {
                let t = a % b;
                a = b;
                b = t;
            }
            a
        }

        let n = points.len();
        let mut cnt1: HashMap<(i64, i64), HashMap<i64, i64>> = HashMap::new();
        let mut cnt2: HashMap<(i32, i32), HashMap<(i64, i64), i64>> = HashMap::new();

        for i in 0..n {
            let (x1, y1) = (points[i][0] as i64, points[i][1] as i64);
            for j in 0..i {
                let (x2, y2) = (points[j][0] as i64, points[j][1] as i64);
                let mut dx = x2 - x1;
                let mut dy = y2 - y1;
                if dx == 0 {
                    dy = 1;
                } else if dy == 0 {
                    dx = 1;
                } else {
                    if dx < 0 {
                        dx = -dx;
                        dy = -dy;
                    }
                    let g = gcd(dx, dy.abs());
                    dx /= g;
                    dy /= g;
                }

                let slope = (dx, dy);
                let intercept = dy * x1 - dx * y1;
                *cnt1.entry(slope).or_default().entry(intercept).or_insert(0) += 1;

                let mid = ((x1 + x2) as i32, (y1 + y2) as i32);
                *cnt2.entry(mid).or_default().entry(slope).or_insert(0) += 1;
            }
        }

        let mut ans = 0i64;
        for e in cnt1.values() {
            let mut s = 0i64;
            for &t in e.values() {
                ans += s * t;
                s += t;
            }
        }
        for e in cnt2.values() {
            let mut s = 0i64;
            for &t in e.values() {
                ans -= s * t;
                s += t;
            }
        }
        ans as i32
    }
}
