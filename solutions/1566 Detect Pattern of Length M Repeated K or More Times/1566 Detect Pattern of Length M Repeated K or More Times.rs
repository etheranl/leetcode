// @desc see:https://leetcode.com/problems/detect-pattern-of-length-m-repeated-k-or-more-times/description/

impl Solution {
    pub fn contains_pattern(arr: Vec<i32>, m: i32, k: i32) -> bool {
        let m = m.cast_unsigned();
        let k = k.cast_unsigned();
        let required = m * (k - 1);
        let mut length = 0;

        for (old, new) in arr.iter().zip(&arr[m as usize..]) {
            if old == new {
                length += 1;

                if length >= required {
                    return true;
                }
            } else {
                length = 0;
            }
        }

        false
    }
}
