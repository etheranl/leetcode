// @desc see:https://leetcode.com/problems/sort-the-students-by-their-kth-score/description/

func sortTheStudents(score [][]int, k int) [][]int {
	sort.Slice(score, func(i, j int) bool { return score[i][k] > score[j][k] })
	return score
}
