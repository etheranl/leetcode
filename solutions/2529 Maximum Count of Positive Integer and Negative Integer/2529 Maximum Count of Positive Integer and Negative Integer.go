// @desc see:https://leetcode.com/problems/maximum-count-of-positive-integer-and-negative-integer/description/

func maximumCount(nums []int) int {
	var a, b int
	for _, x := range nums {
		if x > 0 {
			a++
		} else if x < 0 {
			b++
		}
	}
	return max(a, b)
}
