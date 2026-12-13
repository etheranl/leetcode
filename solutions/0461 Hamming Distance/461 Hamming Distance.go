// @desc see:https://leetcode.com/problems/hamming-distance/description/

func hammingDistance(x int, y int) int {
	return bits.OnesCount(uint(x ^ y))
}
