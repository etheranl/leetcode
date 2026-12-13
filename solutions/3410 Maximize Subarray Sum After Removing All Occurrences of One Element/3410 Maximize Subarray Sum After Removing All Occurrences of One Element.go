// @desc see:https://leetcode.com/problems/maximize-subarray-sum-after-removing-all-occurrences-of-one-element/description/

import "math"

func maxSubarraySum(nums []int) int64 {
	result := int64(math.MinInt64)
	var curr, mn, mn0 int64
	mn1 := make(map[int]int64)

	for _, x := range nums {
		xi := int64(x)
		curr += xi
		if curr-mn > result {
			result = curr - mn
		}
		if x < 0 {
			prev := mn1[x]
			next := min(prev, mn0) + xi
			mn1[x] = next
			if next < mn {
				mn = next
			}
		}
		if curr < mn0 {
			mn0 = curr
		}
		if mn0 < mn {
			mn = mn0
		}
	}
	return result
}
