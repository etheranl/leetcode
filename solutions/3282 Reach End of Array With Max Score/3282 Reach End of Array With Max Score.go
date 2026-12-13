// @desc see:https://leetcode.com/problems/reach-end-of-array-with-max-score/description/

func findMaximumScore(nums []int) (ans int64) {
	mx := 0
	for _, x := range nums[:len(nums)-1] {
		mx = max(mx, x)
		ans += int64(mx)
	}
	return
}
