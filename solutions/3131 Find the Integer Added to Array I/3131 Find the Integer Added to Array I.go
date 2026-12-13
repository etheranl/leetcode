// @desc see:https://leetcode.com/problems/find-the-integer-added-to-array-i/description/

func addedInteger(nums1 []int, nums2 []int) int {
	return slices.Min(nums2) - slices.Min(nums1)
}
