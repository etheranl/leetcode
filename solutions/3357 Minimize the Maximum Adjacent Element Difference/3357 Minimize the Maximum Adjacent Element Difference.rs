// @desc see:https://leetcode.com/problems/minimize-the-maximum-adjacent-element-difference/description/

impl Solution {
    pub fn min_difference(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut max_diff: i64 = 0;
        let mut min_val: i64 = i64::MAX;
        let mut max_val: i64 = i64::MIN;

        for i in 0..n {
            if nums[i] != -1 {
                if i + 1 < n && nums[i + 1] != -1 {
                    let d = (nums[i] as i64 - nums[i + 1] as i64).abs();
                    max_diff = max_diff.max(d);
                }
                continue;
            }
            if i > 0 && nums[i - 1] != -1 {
                let v = nums[i - 1] as i64;
                min_val = min_val.min(v);
                max_val = max_val.max(v);
            }
            if i + 1 < n && nums[i + 1] != -1 {
                let v = nums[i + 1] as i64;
                min_val = min_val.min(v);
                max_val = max_val.max(v);
            }
        }

        if min_val > max_val {
            return max_diff as i32;
        }

        let check = |d: i64| -> bool {
            let x = min_val + d;
            let y = max_val - d;
            if x >= y {
                return true;
            }

            let mut prev: i64 = -1;
            let mut cnt = 0usize;
            for &val in &nums {
                if val == -1 {
                    cnt += 1;
                    continue;
                }
                let cur = val as i64;
                if cnt > 0 {
                    if prev == -1 {
                        if (cur - x).abs().min((cur - y).abs()) > d {
                            return false;
                        }
                    } else {
                        let single_best = (prev - x)
                            .abs()
                            .max((cur - x).abs())
                            .min((prev - y).abs().max((cur - y).abs()));
                        if single_best > d {
                            if cnt == 1 || y - x > d {
                                return false;
                            }
                            if (prev - x).abs().min((prev - y).abs()) > d {
                                return false;
                            }
                            if (cur - x).abs().min((cur - y).abs()) > d {
                                return false;
                            }
                        }
                    }
                    cnt = 0;
                }
                prev = cur;
            }
            if cnt > 0 && prev != -1 && (prev - x).abs().min((prev - y).abs()) > d {
                return false;
            }
            true
        };

        let mut lo = max_diff;
        let mut hi = max_diff.max((max_val - min_val + 1) / 2);
        while lo < hi {
            let mid = lo + (hi - lo) / 2;
            if check(mid) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        lo as i32
    }
}
