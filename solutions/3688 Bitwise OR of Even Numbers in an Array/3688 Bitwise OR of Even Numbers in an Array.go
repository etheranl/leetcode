// @desc see:https://leetcode.com/problems/bitwise-or-of-even-numbers-in-an-array/description/

func evenNumberBitwiseORs(nums []int) (ans int) {
	for _, x := range nums {
		if x%2 == 0 {
			ans |= x
		}
	}
	return
}
