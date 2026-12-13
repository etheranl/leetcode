// @desc see:https://leetcode.com/problems/xor-operation-in-an-array/description/

func xorOperation(n int, start int) (ans int) {
	for i := 0; i < n; i++ {
		ans ^= start + 2*i
	}
	return
}
