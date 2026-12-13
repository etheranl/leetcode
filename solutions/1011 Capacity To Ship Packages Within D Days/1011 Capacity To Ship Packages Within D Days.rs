// @desc see:https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/description/

impl Solution {
    fn check(weights: &[i32], mut days: u32, capacity: u32) -> bool {
        let mut sum = 0;

        days -= 1;

        for &weight in weights {
            let weight = weight.cast_unsigned();
            let candidate = sum + weight;

            if candidate <= capacity {
                sum = candidate;
            } else {
                if days == 0 {
                    return false;
                }

                days -= 1;
                sum = weight;
            }
        }

        true
    }

    pub fn ship_within_days(weights: Vec<i32>, days: i32) -> i32 {
        let weights = weights.as_slice();
        let days = days.cast_unsigned();
        let mut max = 0;
        let mut total = 0;

        for &weight in weights {
            let weight = weight.cast_unsigned();

            max = max.max(weight);
            total += weight;
        }

        let mut left = max;
        let mut right = total;

        while left < right {
            let middle = u32::midpoint(left, right);

            if Self::check(weights, days, middle) {
                right = middle;
            } else {
                left = middle + 1;
            }
        }

        left as _
    }
}
