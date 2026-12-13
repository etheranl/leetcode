// @desc see:https://leetcode.com/problems/minimum-cost-of-buying-candies-with-discount/description/

impl Solution {
    pub fn minimum_cost(cost: Vec<i32>) -> i32 {
        let mut cost = cost;

        cost.sort_unstable_by(|lhs, rhs| rhs.cmp(lhs));

        let mut result = 0;
        let (chunks, remainder) = cost.as_chunks::<3>();

        for chunk in chunks {
            result += chunk[0] + chunk[1];
        }

        result += remainder.iter().sum::<i32>();

        result
    }
}
