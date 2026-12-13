// @desc see:https://leetcode.com/problems/number-of-1-bits/description/

func hammingWeight(num uint32) int {
	ans := 0
	for num != 0 {
		num &= num - 1
		ans++
	}
	return ans
}
