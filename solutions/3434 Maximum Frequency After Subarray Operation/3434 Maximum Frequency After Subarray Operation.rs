// @desc see:https://leetcode.com/problems/maximum-frequency-after-subarray-operation/description/

impl Solution {
    pub fn max_frequency(nums: Vec<i32>, k: i32) -> i32 {
        let mut cnt = [0i32; 51];
        let mut result = 0i32;
        let ku = k as usize;
        for x in nums {
            let xu = x as usize;
            let best = cnt[xu].max(cnt[ku]) + 1;
            cnt[xu] = best;
            let keep = result + if x == k { 1 } else { 0 };
            result = keep.max(best);
        }
        result
    }
}
