// @desc see:https://leetcode.com/problems/power-of-four/description/

func isPowerOfFour(n int) bool {
	return n > 0 && (n&(n-1)) == 0 && (n&0xaaaaaaaa) == 0
}
