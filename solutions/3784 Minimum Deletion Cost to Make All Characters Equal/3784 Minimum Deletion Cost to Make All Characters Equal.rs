// @desc see:https://leetcode.com/problems/minimum-deletion-cost-to-make-all-characters-equal/description/

impl Solution {
    pub fn min_cost(s: String, cost: Vec<i32>) -> i64 {
        let mut buckets = [0; 26];

        s.into_bytes()
            .into_iter()
            .zip(cost)
            .for_each(|(c, cost)| buckets[usize::from(c) - usize::from(b'a')] += u64::from(cost.cast_unsigned()));

        let mut max = 0;
        let mut sum = 0;

        for cost in buckets {
            max = max.max(cost);
            sum += cost;
        }

        (sum - max).cast_signed()
    }
}
