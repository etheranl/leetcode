// @desc see:https://leetcode.com/problems/remove-9/description/

func newInteger(n int) int {
	result := 0
	base := 1
	for n > 0 {
		result += (n % 9) * base
		n /= 9
		base *= 10
	}
	return result
}
