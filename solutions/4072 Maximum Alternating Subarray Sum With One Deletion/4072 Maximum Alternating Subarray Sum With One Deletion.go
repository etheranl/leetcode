// @desc see:https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/description/

import "math"

func maxAlternatingSum(nums []int) int64 {
	const negInf int64 = math.MinInt64 / 4
	result := negInf
	dp00, dp01 := negInf, negInf
	dp10, dp11 := negInf, negInf
	for _, v := range nums {
		x := int64(v)
		ndp10 := max(dp11+x, dp00)
		ndp11 := max(dp10-x, dp01)
		ndp00 := max(dp01, 0) + x
		ndp01 := dp00 - x
		dp10, dp11, dp00, dp01 = ndp10, ndp11, ndp00, ndp01
		result = max(result, dp00, dp01, dp10, dp11)
	}
	return result
}
