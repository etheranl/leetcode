// @desc see:https://leetcode.com/problems/maximum-xor-after-operations/description/

func maximumXOR(nums []int) (ans int) {
	for _, x := range nums {
		ans |= x
	}
	return
}
