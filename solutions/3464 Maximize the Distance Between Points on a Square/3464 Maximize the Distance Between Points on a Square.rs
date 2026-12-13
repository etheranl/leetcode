// @desc see:https://leetcode.com/problems/maximize-the-distance-between-points-on-a-square/description/

impl Solution {
    pub fn max_distance(side: i32, points: Vec<Vec<i32>>, k: i32) -> i32 {
        let s = side as i64;
        let mut nums = Vec::with_capacity(points.len());
        for p in &points {
            let (x, y) = (p[0] as i64, p[1] as i64);
            if x == 0 {
                nums.push(y);
            } else if y == s {
                nums.push(s + x);
            } else if x == s {
                nums.push(s * 3 - y);
            } else {
                nums.push(s * 4 - x);
            }
        }
        nums.sort_unstable();

        let total = s * 4;
        let check = |lo: i32| -> bool {
            let l64 = lo as i64;
            for &start in &nums {
                let end = start + total - l64;
                let mut cur = start;
                let mut ok = true;
                for _ in 0..k - 1 {
                    let target = cur + l64;
                    let idx = nums.partition_point(|&v| v < target);
                    if idx == nums.len() || nums[idx] > end {
                        ok = false;
                        break;
                    }
                    cur = nums[idx];
                }
                if ok {
                    return true;
                }
            }
            false
        };

        let (mut l, mut r) = (1, side);
        while l < r {
            let mid = l + (r - l + 1) / 2;
            if check(mid) {
                l = mid;
            } else {
                r = mid - 1;
            }
        }
        l
    }
}
