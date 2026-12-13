// @desc see:https://leetcode.com/problems/find-the-most-competitive-subsequence/description/

impl Solution {
    pub fn most_competitive(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let mut nums = nums;
        let k = k.cast_unsigned() as usize;
        let buffer = nums.as_mut_slice();
        let n = buffer.len();
        let mut i = 0;
        let mut stack_length = 0;

        while let Some(&value) = buffer.get(i) {
            while i - stack_length < n - k {
                if let Some(&top) = buffer.get(stack_length.wrapping_sub(1)) {
                    if value < top {
                        stack_length -= 1;
                    } else {
                        break;
                    }
                } else {
                    break;
                }
            }

            if stack_length < k {
                buffer[stack_length] = value;
                stack_length += 1;
            }

            i += 1;
        }

        nums.truncate(k);

        nums
    }
}
