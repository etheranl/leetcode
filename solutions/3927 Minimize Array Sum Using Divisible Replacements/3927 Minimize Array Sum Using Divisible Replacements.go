// @desc see:https://leetcode.com/problems/minimize-array-sum-using-divisible-replacements/description/

func minArraySum(nums []int) int64 {
	mx := 0
	for _, x := range nums {
		if x > mx {
			mx = x
		}
	}
	lookup := make([]int, mx+1)
	for _, x := range nums {
		lookup[x] = x
	}
	for i := 1; i <= mx; i++ {
		if lookup[i] != i {
			continue
		}
		for j := i + i; j <= mx; j += i {
			if lookup[j] == j {
				lookup[j] = i
			}
		}
	}
	var result int64
	for _, x := range nums {
		result += int64(lookup[x])
	}
	return result
}
