// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/

func maxProfit(prices []int) (ans int) {
	mi := prices[0]
	for _, v := range prices {
		ans = max(ans, v-mi)
		mi = min(mi, v)
	}
	return
}
