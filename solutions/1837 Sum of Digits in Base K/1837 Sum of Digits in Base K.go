// @desc see:https://leetcode.com/problems/sum-of-digits-in-base-k/description/

func sumBase(n int, k int) (ans int) {
	for n > 0 {
		ans += n % k
		n /= k
	}
	return
}
