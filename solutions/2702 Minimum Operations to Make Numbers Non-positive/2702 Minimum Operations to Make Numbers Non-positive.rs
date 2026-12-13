// @desc see:https://leetcode.com/problems/minimum-operations-to-make-numbers-non-positive/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, x: i32, y: i32) -> i32 {
        let x = x as i64;
        let y = y as i64;
        let check = |t: i64| -> bool {
            let mut cnt = 0i64;
            for &v in &nums {
                let v = v as i64;
                if v > t * y {
                    cnt += (v - t * y + x - y - 1) / (x - y);
                }
            }
            cnt <= t
        };

        let mut l = 0i64;
        let mut r = *nums.iter().max().unwrap_or(&0) as i64;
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
