// @desc see:https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/description/

impl Solution {
    fn make_range([start, end]: [i32; 2]) -> u64 {
        ((1 << end) - 1) ^ ((1 << (start - 1)) - 1)
    }

    pub fn is_covered(ranges: Vec<Vec<i32>>, left: i32, right: i32) -> bool {
        let mut covered = 0_u64;

        for range in ranges {
            covered |= Self::make_range(range.try_into().ok().unwrap());
        }

        let expected = Self::make_range([left, right]);

        covered & expected == expected
    }
}
