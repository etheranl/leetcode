// @desc see:https://leetcode.com/problems/find-the-mirror-exception/description/

impl Solution {
    fn reverse(mut x: u32) -> u32 {
        let mut result = 0;

        while x != 0 {
            result = result * 10 + x % 10;
            x /= 10;
        }

        result
    }

    pub fn find_mirror_exception(nums: Vec<i32>) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut seen = [false; 100];

        for &num in &nums {
            seen[num as usize - 1] = true;
        }

        for &num in &nums {
            if !seen[Self::reverse(num) as usize - 1] {
                return num.cast_signed();
            }
        }

        -1
    }
}
