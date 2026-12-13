// @desc see:https://leetcode.com/problems/coin-change-ii/description/

impl Solution {
    pub fn change(amount: i32, coins: Vec<i32>) -> i32 {
        let amount = amount as usize;
        let mut cache = vec![0; amount + 1];

        cache[0] = 1;

        for coin in coins {
            for i in 1..=amount {
                if let Some(&r) = cache.get(i.wrapping_sub(coin as usize)) {
                    cache[i] += r;
                }
            }
        }

        *cache.last().unwrap()
    }
}
