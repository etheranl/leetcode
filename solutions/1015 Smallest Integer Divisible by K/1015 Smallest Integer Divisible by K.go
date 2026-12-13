// @desc see:https://leetcode.com/problems/smallest-integer-divisible-by-k/description/

func smallestRepunitDivByK(k int) int {
	n := 1 % k
	for i := 1; i <= k; i++ {
		if n == 0 {
			return i
		}
		n = (n*10 + 1) % k
	}
	return -1
}
