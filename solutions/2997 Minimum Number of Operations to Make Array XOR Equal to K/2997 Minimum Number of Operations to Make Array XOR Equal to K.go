// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-array-xor-equal-to-k/description/

func minOperations(nums []int, k int) (ans int) {
	for _, x := range nums {
		k ^= x
	}
	return bits.OnesCount(uint(k))
}
