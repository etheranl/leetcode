// @desc see:https://leetcode.com/problems/time-needed-to-buy-tickets/description/

impl Solution {
    pub fn time_required_to_buy(tickets: Vec<i32>, k: i32) -> i32 {
        let k = k.cast_unsigned() as usize;
        let mut result = 0;
        let target = tickets[k];
        let (left, right) = tickets.split_at(k + 1);

        for &num in left {
            result += num.min(target);
        }

        for &num in right {
            result += num.min(target - 1);
        }

        result
    }
}
