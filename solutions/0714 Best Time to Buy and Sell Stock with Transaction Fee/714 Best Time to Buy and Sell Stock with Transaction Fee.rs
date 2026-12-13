// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/description/

impl Solution {
    pub fn max_profit(prices: Vec<i32>, fee: i32) -> i32 {
        let mut sold = 0;
        let mut bought = i32::MIN;

        for price in prices {
            let new_sold = sold.max(bought + price);
            let new_bought = bought.max(sold - (price + fee));

            sold = new_sold;
            bought = new_bought;
        }

        sold
    }
}
