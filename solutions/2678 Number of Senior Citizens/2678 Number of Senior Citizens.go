// @desc see:https://leetcode.com/problems/number-of-senior-citizens/description/

func countSeniors(details []string) (ans int) {
	for _, x := range details {
		age, _ := strconv.Atoi(x[11:13])
		if age > 60 {
			ans++
		}
	}
	return
}
