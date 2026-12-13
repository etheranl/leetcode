// @desc see:https://leetcode.com/problems/maximum-ice-cream-bars/description/

impl Solution {
    pub fn max_ice_cream(costs: Vec<i32>, coins: i32) -> i32 {
        let costs = costs.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let iter_costs = || costs.iter().copied();
        let min = iter_costs().min().unwrap();

        assert_ne!(min, 0);

        let max = iter_costs().max().unwrap();
        let mut counts = vec![0; (max - min) as usize + 1].into_boxed_slice();

        for cost in costs {
            counts[(cost - min) as usize] += 1;
        }

        let mut coins = coins.cast_unsigned();
        let mut result = 0;

        for (cost, &count) in (min..u32::MAX).zip(&*counts) {
            let total_cost = cost * count;

            if total_cost < coins {
                coins -= total_cost;
                result += count;
            } else {
                result += coins / cost;

                break;
            }
        }

        result as _
    }
}
