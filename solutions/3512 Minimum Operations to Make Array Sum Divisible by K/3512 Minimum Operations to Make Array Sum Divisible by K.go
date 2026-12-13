// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-sum-divisible-by-k/description/

func minOperations(nums []int, k int) (ans int) {
	for _, x := range nums {
		ans = (ans + x) % k
	}
	return
}
