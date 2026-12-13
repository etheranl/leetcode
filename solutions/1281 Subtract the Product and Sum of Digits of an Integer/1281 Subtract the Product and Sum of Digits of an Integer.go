// @desc see:https://leetcode.com/problems/subtract-the-product-and-sum-of-digits-of-an-integer/description/

func subtractProductAndSum(n int) int {
	x, y := 1, 0
	for ; n > 0; n /= 10 {
		v := n % 10
		x *= v
		y += v
	}
	return x - y
}
