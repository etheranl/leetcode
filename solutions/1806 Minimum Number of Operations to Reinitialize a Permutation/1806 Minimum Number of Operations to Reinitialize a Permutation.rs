// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-reinitialize-a-permutation/description/

impl Solution {
    pub fn reinitialize_permutation(n: i32) -> i32 {
        let n = n as u16;

        if n == 2 {
            1
        } else {
            let modulus = n - 1;
            let mut result = 2;
            let mut i = 4_u16;

            loop {
                i = i.checked_sub(modulus).unwrap_or(i);

                if i == 1 {
                    break;
                }

                result += 1;
                i *= 2;
            }

            result
        }
    }
}
