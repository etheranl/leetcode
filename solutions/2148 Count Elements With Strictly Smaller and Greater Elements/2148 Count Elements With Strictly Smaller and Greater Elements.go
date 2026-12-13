// @desc see:https://leetcode.com/problems/count-elements-with-strictly-smaller-and-greater-elements/description/

func countElements(nums []int) (ans int) {
	mi := slices.Min(nums)
	mx := slices.Max(nums)
	for _, x := range nums {
		if mi < x && x < mx {
			ans++
		}
	}
	return
}
