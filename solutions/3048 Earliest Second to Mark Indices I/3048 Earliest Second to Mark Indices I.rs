// @desc see:https://leetcode.com/problems/earliest-second-to-mark-indices-i/description/

impl Solution {
    pub fn earliest_second_to_mark_indices(nums: Vec<i32>, change_indices: Vec<i32>) -> i32 {
        let n = nums.len();
        let m = change_indices.len();
        let check = |t: usize| -> bool {
            let mut last = vec![usize::MAX; n];
            for s in 0..t {
                last[change_indices[s] as usize - 1] = s;
            }
            let mut decrement = 0i64;
            let mut marked = 0usize;
            for s in 0..t {
                let idx = change_indices[s] as usize - 1;
                if last[idx] == s {
                    if decrement < nums[idx] as i64 {
                        return false;
                    }
                    decrement -= nums[idx] as i64;
                    marked += 1;
                } else {
                    decrement += 1;
                }
            }
            marked == n
        };

        let mut l = 0usize;
        let mut r = m + 1;
        while l < r {
            let mid = l + (r - l) / 2;
            if check(mid) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        if l > m { -1 } else { l as i32 }
    }
}
