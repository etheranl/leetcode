// @desc see:https://leetcode.com/problems/count-pairs-whose-sum-is-less-than-target/description/

func countPairs(nums []int, target int) (ans int) {
	sort.Ints(nums)
	for j, x := range nums {
		i := sort.SearchInts(nums[:j], target-x)
		ans += i
	}
	return
}
