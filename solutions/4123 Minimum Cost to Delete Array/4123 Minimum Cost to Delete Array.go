// @desc see:https://leetcode.com/problems/minimum-cost-to-delete-array/description/

import "math"

func minCost(nums []int) int64 {
	var dp0 int64
	dp1 := int64(math.MaxInt64 / 4)
	for i := 1; i < len(nums)-1; i++ {
		x := int64(nums[i])
		ndp0 := min(dp0, dp1+x)
		ndp1 := min(dp1, dp0+x)
		dp0, dp1 = ndp0, ndp1
	}
	return dp0 + int64(nums[0]) + int64(nums[len(nums)-1])
}
