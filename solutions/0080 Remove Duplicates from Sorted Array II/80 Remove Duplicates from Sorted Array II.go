// @desc see:https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/description/

func removeDuplicates(nums []int) int {
	k := 0
	for _, x := range nums {
		if k < 2 || x != nums[k-2] {
			nums[k] = x
			k++
		}
	}
	return k
}
