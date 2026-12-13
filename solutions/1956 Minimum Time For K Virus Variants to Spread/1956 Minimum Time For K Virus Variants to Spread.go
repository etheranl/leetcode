// @desc see:https://leetcode.com/problems/minimum-time-for-k-virus-variants-to-spread/description/

func minDayskVariants(points [][]int, k int) int {
	abs := func(v int) int {
		if v < 0 {
			return -v
		}
		return v
	}

	check := func(day int) bool {
		for x := 1; x <= 100; x++ {
			for y := 1; y <= 100; y++ {
				count := 0
				for _, p := range points {
					if abs(x-p[0])+abs(y-p[1]) <= day {
						count++
					}
				}
				if count >= k {
					return true
				}
			}
		}
		return false
	}

	left, right := 0, 200
	for left < right {
		mid := (left + right) / 2
		if check(mid) {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}
