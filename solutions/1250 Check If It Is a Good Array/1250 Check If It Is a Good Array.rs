// @desc see:https://leetcode.com/problems/check-if-it-is-a-good-array/description/

impl Solution {
    fn gcd(mut lhs: u32, mut rhs: u32) -> u32 {
        while rhs != 0 {
            let new_rhs = lhs % rhs;

            lhs = rhs;
            rhs = new_rhs;
        }

        lhs
    }

    pub fn is_good_array(nums: Vec<i32>) -> bool {
        let mut iter = nums.into_iter().map(i32::cast_unsigned);
        let mut gcd = iter.next().unwrap();

        for num in iter {
            gcd = Self::gcd(gcd, num);
        }

        gcd == 1
    }
}
