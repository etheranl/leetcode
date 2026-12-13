// @desc see:https://leetcode.com/problems/minimum-threshold-for-inversion-pairs-count/description/

impl Solution {
    pub fn min_threshold(nums: Vec<i32>, k: i32) -> i32 {
        let mut uniq = nums.clone();
        uniq.sort_unstable();
        uniq.dedup();
        let m = uniq.len();
        let k = k as i64;

        let count_inversions = |threshold: i64| -> bool {
            let mut bit = vec![0i64; m + 1];
            let mut count = 0i64;
            for &num in nums.iter().rev() {
                let left_bound = (num as i64) - threshold;
                let lo = uniq.partition_point(|&x| (x as i64) < left_bound);
                let hi = uniq.partition_point(|&x| x < num);

                let mut s_hi = 0i64;
                let mut idx = hi;
                while idx > 0 {
                    s_hi += bit[idx];
                    idx -= idx & (!idx + 1);
                }
                let mut s_lo = 0i64;
                let mut idx = lo;
                while idx > 0 {
                    s_lo += bit[idx];
                    idx -= idx & (!idx + 1);
                }
                count += s_hi - s_lo;
                if count >= k {
                    return true;
                }

                let pos = uniq.binary_search(&num).unwrap() + 1;
                let mut idx = pos;
                while idx <= m {
                    bit[idx] += 1;
                    idx += idx & (!idx + 1);
                }
            }
            false
        };

        let min_v = uniq[0] as i64;
        let max_v = uniq[m - 1] as i64;
        let max_threshold = max_v - min_v + 1;
        if !count_inversions(max_threshold) {
            return -1;
        }

        let mut left = 0i64;
        let mut right = max_threshold;
        while left < right {
            let mid = left + (right - left) / 2;
            if count_inversions(mid) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        left as i32
    }
}
