// @desc see:https://leetcode.com/problems/find-the-xor-of-numbers-which-appear-twice/description/

impl Solution {
    pub fn duplicate_numbers_xor(nums: Vec<i32>) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut bits = 0_u64;

        for &num in &nums {
            bits |= 1 << num;
        }

        let mut xor = 0;

        while bits != 0 {
            let num = bits.trailing_zeros();

            xor ^= num;
            bits ^= 1 << num;
        }

        nums.iter().fold(xor, |xor, &num| xor ^ num).cast_signed()
    }
}
