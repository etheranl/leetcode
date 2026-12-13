// @desc see:https://leetcode.com/problems/bitwise-and-of-numbers-range/description/

func rangeBitwiseAnd(left int, right int) int {
	for left < right {
		right &= (right - 1)
	}
	return right
}
