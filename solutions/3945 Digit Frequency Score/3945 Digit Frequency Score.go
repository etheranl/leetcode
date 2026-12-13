// @desc see:https://leetcode.com/problems/digit-frequency-score/description/

func digitFrequencyScore(n int) (ans int) {
	for ; n > 0; n /= 10 {
		ans += n % 10
	}
	return
}
