// @desc see:https://leetcode.com/problems/make-two-arrays-equal-by-reversing-subarrays/description/

func canBeEqual(target []int, arr []int) bool {
	sort.Ints(target)
	sort.Ints(arr)
	return reflect.DeepEqual(target, arr)
}
