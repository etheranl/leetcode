// @desc see:https://leetcode.com/problems/number-of-pairs-of-strings-with-concatenation-equal-to-target/description/

func numOfPairs(nums []string, target string) (ans int) {
	for i, a := range nums {
		for j, b := range nums {
			if i != j && a+b == target {
				ans++
			}
		}
	}
	return ans
}
