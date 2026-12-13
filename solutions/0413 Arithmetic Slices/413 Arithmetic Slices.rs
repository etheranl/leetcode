// @desc see:https://leetcode.com/problems/arithmetic-slices/description/

impl Solution {
    pub fn number_of_arithmetic_slices(a: Vec<i32>) -> i32 {
        let mut result = 0;

        if let Some(&[first, second]) = a.get(..2) {
            let mut start = 1;
            let mut diff = second - first;
            let mut prev = second;
            let mut i = 2;

            while let Some(&value) = a.get(i) {
                let new_diff = value - prev;

                if new_diff == diff {
                    result += i - start;
                } else {
                    start = i;
                    diff = new_diff;
                }

                prev = value;
                i += 1;
            }
        }

        result as _
    }
}
