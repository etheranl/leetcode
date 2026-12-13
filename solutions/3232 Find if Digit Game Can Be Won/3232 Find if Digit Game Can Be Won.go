// @desc see:https://leetcode.com/problems/find-if-digit-game-can-be-won/description/

func canAliceWin(nums []int) bool {
	a, b := 0, 0
	for _, x := range nums {
		if x < 10 {
			a += x
		} else {
			b += x
		}
	}
	return a != b
}
