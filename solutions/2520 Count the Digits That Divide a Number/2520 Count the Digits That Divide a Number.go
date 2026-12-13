// @desc see:https://leetcode.com/problems/count-the-digits-that-divide-a-number/description/

func countDigits(num int) (ans int) {
	for x := num; x > 0; x /= 10 {
		if num%(x%10) == 0 {
			ans++
		}
	}
	return
}
