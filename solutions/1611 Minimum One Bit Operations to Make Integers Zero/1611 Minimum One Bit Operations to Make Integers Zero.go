// @desc see:https://leetcode.com/problems/minimum-one-bit-operations-to-make-integers-zero/description/

func minimumOneBitOperations(n int) (ans int) {
	for ; n > 0; n >>= 1 {
		ans ^= n
	}
	return
}
