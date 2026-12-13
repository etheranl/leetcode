// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/description/

func maxProfit(prices []int) (ans int) {
	for i, v := range prices[1:] {
		t := v - prices[i]
		if t > 0 {
			ans += t
		}
	}
	return
}
