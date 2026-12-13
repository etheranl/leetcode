// @desc see:https://leetcode.com/problems/maximum-number-of-operations-with-the-same-score-i/description/

func maxOperations(nums []int) (ans int) {
	s, n := nums[0]+nums[1], len(nums)
	for i := 0; i+1 < n && nums[i]+nums[i+1] == s; i += 2 {
		ans++
	}
	return
}
