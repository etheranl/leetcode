// @desc see:https://leetcode.com/problems/add-digits/description/

func addDigits(num int) int {
	if num == 0 {
		return 0
	}
	return (num-1)%9 + 1
}
