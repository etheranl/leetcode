// @desc see:https://leetcode.com/problems/split-array-by-prime-indices/description/

impl Solution {
    pub fn split_array(nums: Vec<i32>) -> i64 {
        let mut nums = nums;
        let mut diff = i64::from(nums[..nums.len().min(2)].iter().sum::<i32>());

        if let Some(&third) = nums.get(2) {
            diff -= i64::from(third);

            for factor in 2..=(nums.len() - 1).isqrt() {
                nums[factor * factor..].iter_mut().step_by(factor).for_each(|num| {
                    if *num != i32::MIN {
                        diff += i64::from(*num);
                        *num = i32::MIN;
                    }
                });
            }

            nums[3..].iter().step_by(2).for_each(|&num| {
                if num != i32::MIN {
                    diff -= i64::from(num);
                }
            });
        } else {
            diff = i64::from(nums.iter().sum::<i32>());
        }

        diff.wrapping_abs()
    }
}
