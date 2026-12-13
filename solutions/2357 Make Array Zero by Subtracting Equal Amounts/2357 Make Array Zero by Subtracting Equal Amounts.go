// @desc see:https://leetcode.com/problems/make-array-zero-by-subtracting-equal-amounts/description/

func minimumOperations(nums []int) (ans int) {
	s := [101]bool{true}
	for _, x := range nums {
		if !s[x] {
			s[x] = true
			ans++
		}
	}
	return
}
