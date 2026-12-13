// @desc see:https://leetcode.com/problems/check-if-number-is-a-sum-of-powers-of-three/description/

func checkPowersOfThree(n int) bool {
	for n > 0 {
		if n%3 > 1 {
			return false
		}
		n /= 3
	}
	return true
}
