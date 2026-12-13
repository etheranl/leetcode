// @desc see:https://leetcode.com/problems/average-value-of-even-numbers-that-are-divisible-by-three/description/

func averageValue(nums []int) int {
	var s, n int
	for _, x := range nums {
		if x%6 == 0 {
			s += x
			n++
		}
	}
	if n == 0 {
		return 0
	}
	return s / n
}
