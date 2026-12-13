// @desc see:https://leetcode.com/problems/n-repeated-element-in-size-2n-array/description/

func repeatedNTimes(nums []int) int {
	s := map[int]bool{}
	for i := 0; ; i++ {
		if s[nums[i]] {
			return nums[i]
		}
		s[nums[i]] = true
	}
}
