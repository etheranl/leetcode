// @desc see:https://leetcode.com/problems/maximum-product-difference-between-two-pairs/description/

func maxProductDifference(nums []int) int {
	sort.Ints(nums)
	n := len(nums)
	return nums[n-1]*nums[n-2] - nums[0]*nums[1]
}
