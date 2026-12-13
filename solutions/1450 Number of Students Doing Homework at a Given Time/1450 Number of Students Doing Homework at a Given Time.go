// @desc see:https://leetcode.com/problems/number-of-students-doing-homework-at-a-given-time/description/

func busyStudent(startTime []int, endTime []int, queryTime int) (ans int) {
	for i, x := range startTime {
		if x <= queryTime && queryTime <= endTime[i] {
			ans++
		}
	}
	return
}
