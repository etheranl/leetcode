// @desc see:https://leetcode.com/problems/minimum-time-for-k-virus-variants-to-spread/description/

impl Solution {
    pub fn min_daysk_variants(points: Vec<Vec<i32>>, k: i32) -> i32 {
        let (mut min_x, mut max_x) = (i32::MAX, i32::MIN);
        let (mut min_y, mut max_y) = (i32::MAX, i32::MIN);
        for p in &points {
            min_x = min_x.min(p[0]);
            max_x = max_x.max(p[0]);
            min_y = min_y.min(p[1]);
            max_y = max_y.max(p[1]);
        }

        let check = |day: i32| -> bool {
            for x in min_x..=max_x {
                for y in min_y..=max_y {
                    let mut count = 0;
                    for p in &points {
                        if (x - p[0]).abs() + (y - p[1]).abs() <= day {
                            count += 1;
                            if count >= k {
                                return true;
                            }
                        }
                    }
                }
            }
            false
        };

        let mut left = 0;
        let mut right = (max_x - min_x) + (max_y - min_y);
        while left < right {
            let mid = left + (right - left) / 2;
            if check(mid) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        left
    }
}
