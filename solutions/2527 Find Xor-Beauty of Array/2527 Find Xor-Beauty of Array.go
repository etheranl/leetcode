// @desc see:https://leetcode.com/problems/find-xor-beauty-of-array/description/

func xorBeauty(nums []int) (ans int) {
	for _, x := range nums {
		ans ^= x
	}
	return
}
