// @desc see:https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/description/

func maxValue(nums []int) int64 {
	var prefix, mn, maxOdd, maxEven int64
	hasEven := false
	for i, v := range nums {
		if i&1 == 0 {
			prefix += int64(v)
			if hasEven {
				if diff := prefix - maxEven; diff < mn {
					mn = diff
				}
			}
			if !hasEven || prefix > maxEven {
				maxEven = prefix
				hasEven = true
			}
		} else {
			prefix -= int64(v)
			if diff := prefix - maxOdd; diff < mn {
				mn = diff
			}
			if prefix > maxOdd {
				maxOdd = prefix
			}
		}
	}
	return prefix - 2*mn
}
