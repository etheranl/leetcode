// @desc see:https://leetcode.com/problems/minimize-the-maximum-adjacent-element-difference/description/

import "math"

func minDifference(nums []int) int {
	n := len(nums)
	var maxDiff int64
	minVal := int64(math.MaxInt64)
	maxVal := int64(math.MinInt64)

	abs64 := func(a int64) int64 {
		if a < 0 {
			return -a
		}
		return a
	}

	for i := 0; i < n; i++ {
		if nums[i] != -1 {
			if i+1 < n && nums[i+1] != -1 {
				d := abs64(int64(nums[i]) - int64(nums[i+1]))
				if d > maxDiff {
					maxDiff = d
				}
			}
			continue
		}
		if i-1 >= 0 && nums[i-1] != -1 {
			v := int64(nums[i-1])
			if v < minVal {
				minVal = v
			}
			if v > maxVal {
				maxVal = v
			}
		}
		if i+1 < n && nums[i+1] != -1 {
			v := int64(nums[i+1])
			if v < minVal {
				minVal = v
			}
			if v > maxVal {
				maxVal = v
			}
		}
	}

	if minVal > maxVal {
		return int(maxDiff)
	}

	check := func(d int64) bool {
		x := minVal + d
		y := maxVal - d
		if x >= y {
			return true
		}

		var prev int64 = -1
		cnt := 0
		for i := 0; i < n; i++ {
			if nums[i] == -1 {
				cnt++
				continue
			}
			cur := int64(nums[i])
			if cnt > 0 {
				if prev == -1 {
					if min(abs64(cur-x), abs64(cur-y)) > d {
						return false
					}
				} else {
					singleBest := min(
						max(abs64(prev-x), abs64(cur-x)),
						max(abs64(prev-y), abs64(cur-y)),
					)
					if singleBest > d {
						if cnt == 1 || y-x > d {
							return false
						}
						if min(abs64(prev-x), abs64(prev-y)) > d {
							return false
						}
						if min(abs64(cur-x), abs64(cur-y)) > d {
							return false
						}
					}
				}
				cnt = 0
			}
			prev = cur
		}
		if cnt > 0 && prev != -1 {
			if min(abs64(prev-x), abs64(prev-y)) > d {
				return false
			}
		}
		return true
	}

	lo := maxDiff
	hi := max(maxDiff, (maxVal-minVal+1)/2)
	for lo < hi {
		mid := lo + (hi-lo)/2
		if check(mid) {
			hi = mid
		} else {
			lo = mid + 1
		}
	}
	return int(lo)
}
