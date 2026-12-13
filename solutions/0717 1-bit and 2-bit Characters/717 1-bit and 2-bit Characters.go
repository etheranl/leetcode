// @desc see:https://leetcode.com/problems/1-bit-and-2-bit-characters/description/

func isOneBitCharacter(bits []int) bool {
	i, n := 0, len(bits)
	for i < n-1 {
		i += bits[i] + 1
	}
	return i == n-1
}
