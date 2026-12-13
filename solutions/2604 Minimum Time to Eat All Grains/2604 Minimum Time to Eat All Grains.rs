// @desc see:https://leetcode.com/problems/minimum-time-to-eat-all-grains/description/

impl Solution {
    pub fn minimum_time(mut hens: Vec<i32>, mut grains: Vec<i32>) -> i32 {
        hens.sort_unstable();
        grains.sort_unstable();
        let m = grains.len();
        let mut l = 0i64;
        let mut r = (hens[0] as i64 - grains[0] as i64).abs()
            + (grains[m - 1] as i64 - grains[0] as i64);

        let check = |t: i64| -> bool {
            let mut j = 0usize;
            for &hx in &hens {
                if j == m {
                    return true;
                }
                let x = hx as i64;
                let y = grains[j] as i64;
                if y <= x {
                    let d = x - y;
                    if d > t {
                        return false;
                    }
                    while j < m && (grains[j] as i64) <= x {
                        j += 1;
                    }
                    while j < m && d.min(grains[j] as i64 - x) + (grains[j] as i64 - y) <= t {
                        j += 1;
                    }
                } else {
                    while j < m && grains[j] as i64 - x <= t {
                        j += 1;
                    }
                }
            }
            j == m
        };

        while l < r {
            let mid = l + ((r - l) >> 1);
            if check(mid) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        l as i32
    }
}
