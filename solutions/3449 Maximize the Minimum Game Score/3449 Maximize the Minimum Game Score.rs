// @desc see:https://leetcode.com/problems/maximize-the-minimum-game-score/description/

impl Solution {
    pub fn max_score(points: Vec<i32>, m: i32) -> i64 {
        let n = points.len();
        let m = m as i64;
        if m < n as i64 {
            return 0;
        }

        let min_p = *points.iter().min().unwrap() as i64;
        let check = |x: i64| -> bool {
            let mut cnt = 0i64;
            let mut prev = 0i64;
            for (i, &p) in points.iter().enumerate() {
                let p = p as i64;
                let need = (x + p - 1) / p;
                let remain = need - prev;
                if remain >= 1 {
                    prev = remain - 1;
                    cnt += 2 * remain - 1;
                } else if i != n - 1 {
                    prev = 0;
                    cnt += 1;
                }
                if cnt > m {
                    return false;
                }
            }
            true
        };

        let mut left = 1i64;
        let mut right = min_p * ((m + 1) / 2);
        while left <= right {
            let mid = left + (right - left) / 2;
            if check(mid) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        right
    }
}
