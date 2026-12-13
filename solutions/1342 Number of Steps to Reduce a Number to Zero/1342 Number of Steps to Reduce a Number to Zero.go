// @desc see:https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/description/

func numberOfSteps(num int) int {
	ans := 0
	for num != 0 {
		if (num & 1) == 1 {
			num--
		} else {
			num >>= 1
		}
		ans++
	}
	return ans
}
