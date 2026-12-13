// @desc see:https://leetcode.com/problems/maximize-the-topmost-element-after-k-moves/description/

impl Solution {
    pub fn maximum_top(nums: Vec<i32>, k: i32) -> i32 {
        let k = k.cast_unsigned() as usize;

        if nums.len() < 2 {
            if k.is_multiple_of(2) { nums[0] } else { -1 }
        } else {
            let result = if let Some(&right) = nums.get(k) {
                if k < 2 {
                    return right;
                }

                right
            } else {
                i32::MIN
            };

            nums[..(k - 1).min(nums.len())]
                .iter()
                .fold(result, |max, &x| max.max(x))
        }
    }
}
