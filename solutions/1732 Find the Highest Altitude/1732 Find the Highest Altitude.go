// @desc see:https://leetcode.com/problems/find-the-highest-altitude/description/

func largestAltitude(gain []int) (ans int) {
	h := 0
	for _, v := range gain {
		h += v
		if ans < h {
			ans = h
		}
	}
	return
}
