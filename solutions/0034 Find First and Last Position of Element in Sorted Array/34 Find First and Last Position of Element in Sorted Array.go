// @desc see:https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/description/

func searchRange(nums []int, target int) []int {
	l := sort.SearchInts(nums, target)
	r := sort.SearchInts(nums, target+1)
	if l == r {
		return []int{-1, -1}
	}
	return []int{l, r - 1}
}
