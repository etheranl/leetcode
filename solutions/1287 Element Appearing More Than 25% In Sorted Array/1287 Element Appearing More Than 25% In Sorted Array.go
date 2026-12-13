// @desc see:https://leetcode.com/problems/element-appearing-more-than-25-in-sorted-array/description/

func findSpecialInteger(arr []int) int {
	for i := 0; ; i++ {
		if arr[i] == arr[i+len(arr)/4] {
			return arr[i]
		}
	}
}
