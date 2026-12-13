// @desc see:https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown-ii/description/

func maxProfit(prices []int, cooldown int, costs []int) int {
	n := len(prices)
	dp := make([]int, n+1)
	for j := 0; j < n; j++ {
		mx := dp[j]
		pj := prices[j]
		for i := 0; i < j; i++ {
			prevIdx := max(0, i-cooldown)
			if cand := dp[prevIdx] + pj - prices[i] - costs[j-i]; cand > mx {
				mx = cand
			}
		}
		dp[j+1] = mx
	}
	return dp[n]
}
