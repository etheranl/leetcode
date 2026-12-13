// @desc see:https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/description/

impl Solution {
    pub fn count_good_substrings(s: String) -> i32 {
        let mut result = 0;
        let mut iter = s.bytes();
        let mut first = iter.next().unwrap();
        let mut second = first;

        for c in iter {
            result += i32::from(first != second && first != c && second != c);
            first = second;
            second = c;
        }

        result
    }
}
