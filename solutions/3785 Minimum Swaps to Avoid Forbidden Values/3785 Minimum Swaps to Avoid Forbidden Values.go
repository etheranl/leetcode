// @desc see:https://leetcode.com/problems/minimum-swaps-to-avoid-forbidden-values/description/

func minSwaps(nums []int, forbidden []int) int {
	n := len(nums)
	m, vote := -1, 0
	for i := 0; i < n; i++ {
		if nums[i] != forbidden[i] {
			continue
		}
		if vote == 0 {
			m = nums[i]
		}
		if nums[i] == m {
			vote++
		} else {
			vote--
		}
	}

	cnt, cntM, bal := 0, 0, 0
	for i := 0; i < n; i++ {
		if nums[i] != forbidden[i] {
			if nums[i] != m && forbidden[i] != m {
				bal++
			}
		} else {
			cnt++
			if nums[i] != m {
				bal++
			} else {
				bal--
				cntM++
			}
		}
	}

	if bal >= 0 {
		return max(cntM, (cnt+1)>>1)
	}
	return -1
}
