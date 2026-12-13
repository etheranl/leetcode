// @desc see:https://leetcode.com/problems/get-equal-substrings-within-budget/description/

impl Solution {
    pub fn equal_substring(s: String, t: String, max_cost: i32) -> i32 {
        let max_cost = max_cost.cast_unsigned();

        let mut iter = s.bytes().zip(t.bytes()).map(|(lhs, rhs)| u32::from(lhs.abs_diff(rhs)));

        let mut start = 0;
        let mut cost = 0;
        let mut result = 0_u32;

        for (i, value) in (1..).zip(iter.clone()) {
            cost += value;

            while cost > max_cost {
                cost -= iter.next().unwrap();
                start += 1;
            }

            result = result.max(i - start);
        }

        result as _
    }
}
