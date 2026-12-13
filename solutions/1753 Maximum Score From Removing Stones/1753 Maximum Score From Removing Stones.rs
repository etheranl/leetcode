// @desc see:https://leetcode.com/problems/maximum-score-from-removing-stones/description/

impl Solution {
    fn sort_2(a: &mut u32, b: &mut u32) {
        let (new_a, new_b) = if *b < *a { (*b, *a) } else { (*a, *b) };

        *a = new_a;
        *b = new_b;
    }

    fn sort_3(a: &mut u32, b: &mut u32, c: &mut u32) {
        Self::sort_2(a, b);
        Self::sort_2(b, c);
        Self::sort_2(a, b);
    }

    pub fn maximum_score(a: i32, b: i32, c: i32) -> i32 {
        let mut a = a.cast_unsigned();
        let mut b = b.cast_unsigned();
        let mut c = c.cast_unsigned();

        Self::sort_3(&mut a, &mut b, &mut c);

        let a_plus_b = a + b;

        (if a_plus_b < c {
            a_plus_b
        } else {
            u32::midpoint(a_plus_b, c)
        }) as _
    }
}
