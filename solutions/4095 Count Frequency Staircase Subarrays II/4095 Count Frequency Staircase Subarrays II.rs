// @desc see:https://leetcode.com/problems/count-frequency-staircase-subarrays-ii/description/

impl Solution {
    pub fn count_staircase(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let max_val = nums.iter().copied().max().unwrap_or(0) as usize;
        let mut lookup = vec![Vec::new(); max_val + 1];
        let mut result = 0i32;

        for left in (0..n).rev() {
            let v = nums[left] as usize;
            lookup[v].push(left);
            let mut right = left as isize;
            let mut d = 0usize;
            let mut l: isize = -1;
            let mut r = n as isize;

            while right < r && l < r {
                let idxs = &lookup[nums[right as usize] as usize];
                let len = idxs.len();
                if idxs[len - 1] == right as usize {
                    d += 1;
                    if len < d {
                        break;
                    }
                    if len >= d + 1 {
                        let bound = idxs[len - 1 - d] as isize;
                        if bound < r {
                            r = bound;
                        }
                    }
                    let need = idxs[len - d] as isize;
                    if need > l {
                        l = need;
                    }
                }
                if l <= right {
                    result += 1;
                }
                right += 1;
            }
        }

        result
    }
}
