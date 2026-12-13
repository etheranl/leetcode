// @desc see:https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/description/

// See <https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/discuss/1118770/JavaC%2B%2BPython-Accumulate-the-Coins>.

impl Solution {
    pub fn get_maximum_consecutive(coins: Vec<i32>) -> i32 {
        let mut coins = coins;

        coins.sort_unstable();

        let mut result = 1;

        for coin in coins {
            if coin > result {
                break;
            }

            result += coin;
        }

        result
    }
}
