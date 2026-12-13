// @desc see:https://leetcode.com/problems/patching-array/description/

impl Solution {
    pub fn min_patches(nums: Vec<i32>, n: i32) -> i32 {
        let n = n.cast_unsigned();
        let mut result = 0;
        let mut max = 1;
        let mut iter = nums.into_iter();

        while max <= n {
            if let Some(num) = iter.next().map(i32::cast_unsigned) {
                while num > max {
                    max *= 2;
                    result += 1;

                    if max > n {
                        return result;
                    }
                }

                max += num;
            } else {
                loop {
                    max *= 2;
                    result += 1;

                    if max > n {
                        return result;
                    }
                }
            }
        }

        result
    }
}
