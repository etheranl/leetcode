// @desc see:https://leetcode.com/problems/valid-subarrays-with-matching-sum-digits-ii/description/

func countValidSubarrays(nums []int, x int) int64 {
	n := len(nums)
	prefix := make([]int64, n+1)
	for i := 0; i < n; i++ {
		prefix[i+1] = prefix[i] + int64(nums[i])
	}

	total := prefix[n]
	var result int64
	var cnt [10]int
	x64 := int64(x)
	for base := int64(1); x64*base <= total; base *= 10 {
		cnt = [10]int{}
		lowDiff := x64 * base
		highDiff := (x64 + 1) * base
		left, right := 0, 0
		for i := 0; i < n; i++ {
			pi := prefix[i+1]
			upper := pi - lowDiff
			for right <= i && prefix[right] <= upper {
				cnt[prefix[right]%10]++
				right++
			}
			lower := pi - highDiff
			for left <= i && prefix[left] <= lower {
				cnt[prefix[left]%10]--
				left++
			}
			rem := (int(pi%10) - x + 10) % 10
			result += int64(cnt[rem])
		}
	}
	return result
}
