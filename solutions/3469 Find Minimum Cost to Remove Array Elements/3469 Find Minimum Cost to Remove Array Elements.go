// @desc see:https://leetcode.com/problems/find-minimum-cost-to-remove-array-elements/description/

func minCost(nums []int) int {
	n := len(nums)
	const inf = 2_000_000_000
	dp := make([]int, n)
	for i := 1; i < n; i++ {
		dp[i] = inf
	}

	for i := 1; i+1 < n; i += 2 {
		x, y := nums[i], nums[i+1]
		mxXY := max(x, y)
		bestI, bestI1 := inf, inf
		for j := 0; j < i; j++ {
			c := dp[j]
			z := nums[j]
			bestI = min(bestI, c+max(z, y))
			bestI1 = min(bestI1, c+max(z, x))
			dp[j] = c + mxXY
		}
		dp[i] = bestI
		dp[i+1] = bestI1
	}

	last := 0
	limit := n
	if n%2 == 0 {
		last = nums[n-1]
		limit = n - 1
	}
	ans := inf
	for j := 0; j < limit; j++ {
		ans = min(ans, dp[j]+max(nums[j], last))
	}
	return ans
}
