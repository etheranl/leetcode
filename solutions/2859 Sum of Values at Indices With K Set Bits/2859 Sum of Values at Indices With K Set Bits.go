// @desc see:https://leetcode.com/problems/sum-of-values-at-indices-with-k-set-bits/description/

func sumIndicesWithKSetBits(nums []int, k int) (ans int) {
	for i, x := range nums {
		if bits.OnesCount(uint(i)) == k {
			ans += x
		}
	}
	return
}
