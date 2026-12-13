// @desc see:https://leetcode.com/problems/number-of-unique-xor-triplets-i/description/

func uniqueXorTriplets(nums []int) int {
	n := len(nums)
	if n <= 2 {
		return n
	}
	return 1 << bits.Len(uint(n))
}
