// @desc see:https://leetcode.com/problems/student-attendance-record-i/description/

func checkRecord(s string) bool {
	return strings.Count(s, "A") < 2 && !strings.Contains(s, "LLL")
}
