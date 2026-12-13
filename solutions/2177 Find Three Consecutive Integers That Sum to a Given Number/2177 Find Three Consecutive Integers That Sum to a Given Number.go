// @desc see:https://leetcode.com/problems/find-three-consecutive-integers-that-sum-to-a-given-number/description/

func sumOfThree(num int64) []int64 {
	if num%3 != 0 {
		return []int64{}
	}
	x := num / 3
	return []int64{x - 1, x, x + 1}
}
