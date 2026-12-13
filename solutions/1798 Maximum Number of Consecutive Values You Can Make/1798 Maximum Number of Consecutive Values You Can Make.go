// @desc see:https://leetcode.com/problems/maximum-number-of-consecutive-values-you-can-make/description/

func getMaximumConsecutive(coins []int) int {
	sort.Ints(coins)
	ans := 1
	for _, v := range coins {
		if v > ans {
			break
		}
		ans += v
	}
	return ans
}
