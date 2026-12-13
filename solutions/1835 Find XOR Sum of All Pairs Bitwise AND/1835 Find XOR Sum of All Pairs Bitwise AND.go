// @desc see:https://leetcode.com/problems/find-xor-sum-of-all-pairs-bitwise-and/description/

func getXORSum(arr1 []int, arr2 []int) int {
	var a, b int
	for _, v := range arr1 {
		a ^= v
	}
	for _, v := range arr2 {
		b ^= v
	}
	return a & b
}
