// @desc see:https://leetcode.com/problems/final-element-after-subarray-deletions/description/

func finalElement(nums []int) int {
	return max(nums[0], nums[len(nums)-1])
}
