// @desc see:https://leetcode.com/problems/count-monobit-integers/description/

func countMonobit(n int) (ans int) {
	ans = 1
	for i, x := 1, 1; x <= n; i++ {
		ans++
		x += (1 << i)
	}
	return
}
