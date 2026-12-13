// @desc see:https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-i/description/

func minimumCost(nums []int) int {
	a, b, c := nums[0], 100, 100
	for _, x := range nums[1:] {
		if x < b {
			b, c = x, b
		} else if x < c {
			c = x
		}
	}
	return a + b + c
}
