// @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-increasing/description/

func minOperations(nums []int) (ans int) {
	mx := 0
	for _, v := range nums {
		ans += max(0, mx+1-v)
		mx = max(mx+1, v)
	}
	return
}
