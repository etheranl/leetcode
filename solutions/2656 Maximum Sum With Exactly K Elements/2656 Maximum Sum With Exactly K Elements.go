// @desc see:https://leetcode.com/problems/maximum-sum-with-exactly-k-elements/description/

func maximizeSum(nums []int, k int) int {
	x := slices.Max(nums)
	return k*x + k*(k-1)/2
}
