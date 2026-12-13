// @desc see:https://leetcode.com/problems/maximize-greatness-of-an-array/description/

func maximizeGreatness(nums []int) int {
	sort.Ints(nums)
	i := 0
	for _, x := range nums {
		if x > nums[i] {
			i++
		}
	}
	return i
}
