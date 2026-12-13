// @desc see:https://leetcode.com/problems/find-minimum-operations-to-make-all-elements-divisible-by-three/description/

func minimumOperations(nums []int) (ans int) {
	for _, x := range nums {
		if x%3 != 0 {
			ans++
		}
	}
	return
}
