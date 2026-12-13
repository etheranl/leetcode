// @desc see:https://leetcode.com/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/description/

func minNumberOperations(target []int) int {
	f := target[0]
	for i, x := range target[1:] {
		if x > target[i] {
			f += x - target[i]
		}
	}
	return f
}
