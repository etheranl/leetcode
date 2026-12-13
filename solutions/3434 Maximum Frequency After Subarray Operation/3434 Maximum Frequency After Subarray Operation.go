// @desc see:https://leetcode.com/problems/maximum-frequency-after-subarray-operation/description/

func maxFrequency(nums []int, k int) int {
	var cnt [51]int
	result := 0
	for _, x := range nums {
		best := max(cnt[x], cnt[k]) + 1
		cnt[x] = best
		keep := result
		if x == k {
			keep++
		}
		result = max(keep, best)
	}
	return result
}
