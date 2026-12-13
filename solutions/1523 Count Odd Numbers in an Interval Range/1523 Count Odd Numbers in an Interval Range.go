// @desc see:https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/description/

func countOdds(low int, high int) int {
	return ((high + 1) >> 1) - (low >> 1)
}
