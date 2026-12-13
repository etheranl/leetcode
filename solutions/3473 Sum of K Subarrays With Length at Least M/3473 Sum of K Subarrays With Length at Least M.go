// @desc see:https://leetcode.com/problems/sum-of-k-subarrays-with-length-at-least-m/description/

func maxSum(nums []int, k int, m int) int {
	const negInf = -1_000_000_000
	n := len(nums)
	prefix := make([]int, n+1)
	for i := 0; i < n; i++ {
		prefix[i+1] = prefix[i] + nums[i]
	}

	dp := make([]int, n+1)
	for i := 1; i <= n; i++ {
		dp[i] = negInf
	}

	for i := 1; i <= k; i++ {
		newDp := make([]int, n+1)
		for idx := range newDp {
			newDp[idx] = negInf
		}
		mx := negInf
		start := i*m - 1
		for j := start; j < n; j++ {
			if dp[j+1-m] > mx {
				mx = dp[j+1-m]
			}
			best := prefix[j+1] - prefix[j+1-m] + mx
			if j != start {
				best = max(best, newDp[j]+nums[j])
			}
			newDp[j+1] = best
		}
		dp = newDp
	}

	ans := negInf
	for i := k * m; i <= n; i++ {
		if dp[i] > ans {
			ans = dp[i]
		}
	}
	return ans
}
