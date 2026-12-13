// @desc see:https://leetcode.com/problems/make-costs-of-paths-equal-in-a-binary-tree/description/

impl Solution {
    pub fn min_increments(n: i32, cost: Vec<i32>) -> i32 {
        _ = n;

        let mut cost = cost;

        (0..cost.len() / 2)
            .rev()
            .map(|i| {
                let left = cost[i * 2 + 1];
                let right = cost[i * 2 + 2];

                let (min, max) = if right.cast_unsigned() < left.cast_unsigned() {
                    (right, left)
                } else {
                    (left, right)
                };

                cost[i] += max;

                max - min
            })
            .sum()
    }
}
