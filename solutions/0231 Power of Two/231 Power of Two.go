// @desc see:https://leetcode.com/problems/power-of-two/description/

func isPowerOfTwo(n int) bool {
	return n > 0 && (n&(n-1)) == 0
}
