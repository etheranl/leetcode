// @desc see:https://leetcode.com/problems/concatenation-of-array/description/

func getConcatenation(nums []int) []int {
	return append(nums, nums...)
}
