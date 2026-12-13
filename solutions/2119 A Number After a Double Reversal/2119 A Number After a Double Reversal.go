// @desc see:https://leetcode.com/problems/a-number-after-a-double-reversal/description/

func isSameAfterReversals(num int) bool {
	return num == 0 || num%10 != 0
}
