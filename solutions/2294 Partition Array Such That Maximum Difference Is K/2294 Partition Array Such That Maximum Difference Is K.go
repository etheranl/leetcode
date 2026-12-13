// @desc see:https://leetcode.com/problems/partition-array-such-that-maximum-difference-is-k/description/

func partitionArray(nums []int, k int) int {
	sort.Ints(nums)
	ans, a := 1, nums[0]
	for _, b := range nums {
		if b-a > k {
			a = b
			ans++
		}
	}
	return ans
}
