// @desc see:https://leetcode.com/problems/minimum-operations-to-reduce-an-integer-to-0/description/

impl Solution {
    pub fn min_operations(n: i32) -> i32 {
        let mut n = n.cast_unsigned();
        let mut result = 0;

        while n != 0 {
            n >>= n.trailing_zeros();

            loop {
                // Invariant: `n.trailing_ones() != 0`.

                result += 1;

                let trailing_ones = n.trailing_ones();
                let has_one_one = trailing_ones < 2;

                n += u32::from(!has_one_one);
                n >>= trailing_ones;

                if has_one_one {
                    break;
                }
            }
        }

        result
    }
}
