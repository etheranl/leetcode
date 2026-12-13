// @desc see:https://leetcode.com/problems/number-of-employees-who-met-the-target/description/

func numberOfEmployeesWhoMetTarget(hours []int, target int) (ans int) {
	for _, x := range hours {
		if x >= target {
			ans++
		}
	}
	return
}
