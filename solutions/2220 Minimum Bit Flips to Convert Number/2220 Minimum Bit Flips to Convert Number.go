// @desc see:https://leetcode.com/problems/minimum-bit-flips-to-convert-number/description/

func minBitFlips(start int, goal int) int {
	return bits.OnesCount(uint(start ^ goal))
}
