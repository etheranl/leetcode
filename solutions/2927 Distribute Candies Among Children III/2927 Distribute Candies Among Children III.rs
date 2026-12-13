// @desc see:https://leetcode.com/problems/distribute-candies-among-children-iii/description/

impl Solution {
    pub fn distribute_candies(n: i32, limit: i32) -> i64 {
        let n = n as i64;
        let limit = limit as i64;
        let comb2 = |x: i64| -> i64 { x * (x - 1) / 2 };
        if n > 3 * limit {
            return 0;
        }
        let mut ans = comb2(n + 2);
        if n > limit {
            ans -= 3 * comb2(n - limit + 1);
        }
        if n - 2 >= 2 * limit {
            ans += 3 * comb2(n - 2 * limit);
        }
        ans
    }
}
