// @desc see:https://leetcode.com/problems/string-without-aaa-or-bbb/description/

impl Solution {
    pub fn str_without3a3b(a: i32, b: i32) -> String {
        let a = a.cast_unsigned();
        let b = b.cast_unsigned();

        let (a, b, s1, s2, c) = if b < a {
            (b, a, "aab", "ab", 'a')
        } else {
            (a, b, "bba", "ba", 'b')
        };

        let mut result = String::with_capacity((a + b) as _);

        let extra = b - a;

        let (extra, extra_2) = extra.checked_sub(a).map_or((extra, 0), |extra_2| (a, extra_2));

        for _ in 0..extra {
            result.push_str(s1);
        }

        for _ in 0..(a - extra) {
            result.push_str(s2);
        }

        for _ in 0..extra_2 {
            result.push(c);
        }

        result
    }
}
