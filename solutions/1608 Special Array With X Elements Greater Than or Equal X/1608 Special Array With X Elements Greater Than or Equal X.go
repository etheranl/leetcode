// @desc see:https://leetcode.com/problems/special-array-with-x-elements-greater-than-or-equal-x/description/

func specialArray(nums []int) int {
	for x := 1; x <= len(nums); x++ {
		cnt := 0
		for _, v := range nums {
			if v >= x {
				cnt++
			}
		}
		if cnt == x {
			return x
		}
	}
	return -1
}
