// @desc see:https://leetcode.com/problems/maximum-sum-of-m-non-overlapping-subarrays-ii/description/

use std::collections::VecDeque;

impl Solution {
    pub fn maximum_sum(nums: Vec<i32>, m: i32, l: i32, r: i32) -> i64 {
        let n = nums.len();
        let l_us = l as usize;
        let r_us = r as usize;
        let m64 = m as i64;

        let mut prefix = vec![0i64; n + 1];
        for (i, &x) in nums.iter().enumerate() {
            prefix[i + 1] = prefix[i] + x as i64;
        }

        let best_single = || -> i64 {
            let mut result = i64::MIN;
            let mut dq = VecDeque::new();
            for i in 1..=n {
                if i >= l_us {
                    let j = i - l_us;
                    let pj = prefix[j];
                    while let Some(&back) = dq.back() {
                        if prefix[back] >= pj {
                            dq.pop_back();
                        } else {
                            break;
                        }
                    }
                    dq.push_back(j);
                }
                while let Some(&front) = dq.front() {
                    if front + r_us < i {
                        dq.pop_front();
                    } else {
                        break;
                    }
                }
                if let Some(&front) = dq.front() {
                    result = result.max(prefix[i] - prefix[front]);
                }
            }
            result
        };

        let mut dp_val = vec![0i64; n + 1];
        let mut dp_cnt = vec![0i64; n + 1];
        let mut evaluate = |penalty: i64| -> (i64, i64) {
            dp_val[0] = 0;
            dp_cnt[0] = 0;
            let mut dq = VecDeque::new();
            for i in 1..=n {
                if i >= l_us {
                    let j = i - l_us;
                    let vj = dp_val[j] - prefix[j];
                    let cj = dp_cnt[j];
                    while let Some(&back) = dq.back() {
                        let vb = dp_val[back] - prefix[back];
                        if vj > vb || (vj == vb && cj < dp_cnt[back]) {
                            dq.pop_back();
                        } else {
                            break;
                        }
                    }
                    dq.push_back(j);
                }
                while let Some(&front) = dq.front() {
                    if front + r_us < i {
                        dq.pop_front();
                    } else {
                        break;
                    }
                }
                let mut best_v = dp_val[i - 1];
                let mut best_c = dp_cnt[i - 1];
                if let Some(&front) = dq.front() {
                    let cand_v = (dp_val[front] - prefix[front]) + prefix[i] - penalty;
                    let cand_c = dp_cnt[front] + 1;
                    if cand_v > best_v || (cand_v == best_v && cand_c < best_c) {
                        best_v = cand_v;
                        best_c = cand_c;
                    }
                }
                dp_val[i] = best_v;
                dp_cnt[i] = best_c;
            }
            (dp_val[n], dp_cnt[n])
        };

        let single = best_single();
        let (dp0, cnt0) = evaluate(0);
        if cnt0 == 0 {
            return single;
        }
        if cnt0 <= m64 {
            return dp0;
        }

        let mut left = 1i64;
        let mut right = single;
        while left <= right {
            let mid = left + (right - left) / 2;
            if evaluate(mid).1 <= m64 {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        evaluate(left).0 + m64 * left
    }
}
