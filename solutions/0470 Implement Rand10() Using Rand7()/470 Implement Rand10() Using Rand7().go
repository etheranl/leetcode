// @desc see:https://leetcode.com/problems/implement-rand10-using-rand7/description/

func rand10() int {
	for {
		i := rand7() - 1
		j := rand7()
		x := i*7 + j
		if x <= 40 {
			return x%10 + 1
		}
	}
}
