// @desc see:https://leetcode.com/problems/minimum-sum-after-divisible-sum-deletions/description/

import "math"

func minArraySum(nums []int, k int) int64 {
	dp := make([]int64, k)
	for i := range dp {
		dp[i] = math.MaxInt64 / 2
	}
	dp[0] = 0
	var result int64
	k64 := int64(k)
	for _, x := range nums {
		result += int64(x)
		r := int(result % k64)
		if dp[r] < result {
			result = dp[r]
		} else {
			dp[r] = result
		}
	}
	return result
}
