// @desc see:https://leetcode.com/problems/sum-of-squares-of-special-elements/description/

func sumOfSquares(nums []int) (ans int) {
	n := len(nums)
	for i, x := range nums {
		if n%(i+1) == 0 {
			ans += x * x
		}
	}
	return
}
