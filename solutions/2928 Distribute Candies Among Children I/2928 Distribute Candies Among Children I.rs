// @desc see:https://leetcode.com/problems/distribute-candies-among-children-i/description/

impl Solution {
    pub fn distribute_candies(n: i32, limit: i32) -> i32 {
        const fn c2(x: u32) -> u32 {
            x * x.wrapping_sub(1) / 2
        }

        let n = n.cast_unsigned();
        let limit = limit.cast_unsigned();
        let mut x = n + 2;
        let mut result = c2(x);

        x = x.saturating_sub(limit + 1);
        result -= 3 * c2(x);

        x = x.saturating_sub(limit + 1);
        result += 3 * c2(x);

        x = x.saturating_sub(limit + 1);
        result -= c2(x);

        result.cast_signed()
    }
}
