// @desc see:https://leetcode.com/problems/maximum-number-of-groups-entering-a-competition/description/

func maximumGroups(grades []int) int {
	n := len(grades)
	return sort.Search(n, func(k int) bool {
		k++
		return k*k+k > n*2
	})
}
