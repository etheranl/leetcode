// @desc see:https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/description/

func minPairSum(nums []int) (ans int) {
	sort.Ints(nums)
	n := len(nums)
	for i, x := range nums[:n>>1] {
		ans = max(ans, x+nums[n-1-i])
	}
	return
}
