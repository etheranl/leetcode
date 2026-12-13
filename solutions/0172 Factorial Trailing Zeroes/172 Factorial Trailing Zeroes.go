// @desc see:https://leetcode.com/problems/factorial-trailing-zeroes/description/

func trailingZeroes(n int) int {
	ans := 0
	for n > 0 {
		n /= 5
		ans += n
	}
	return ans
}
