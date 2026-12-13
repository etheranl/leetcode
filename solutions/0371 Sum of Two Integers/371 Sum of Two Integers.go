// @desc see:https://leetcode.com/problems/sum-of-two-integers/description/

func getSum(a int, b int) int {
	for b != 0 {
		s := a ^ b
		b = (a & b) << 1
		a = s
	}
	return a
}
