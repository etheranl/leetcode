// @desc see:https://leetcode.com/problems/climbing-stairs/description/

func climbStairs(n int) int {
	a, b := 0, 1
	for i := 0; i < n; i++ {
		a, b = b, a+b
	}
	return b
}
