// @desc see:https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/description/

func countPairs(nums []int, d int) int64 {
	n := len(nums)
	ds := make([]int, n)
	for i, x := range nums {
		sum := 0
		for x > 0 {
			sum += x % 10
			x /= 10
		}
		ds[i] = sum
	}

	var cnt [82]int
	var ans int64
	for j := d; j < n; j++ {
		cnt[ds[j-d]]++
		ans += int64(cnt[ds[j]])
	}
	return ans
}
