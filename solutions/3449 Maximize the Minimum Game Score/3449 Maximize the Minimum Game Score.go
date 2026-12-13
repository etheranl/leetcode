// @desc see:https://leetcode.com/problems/maximize-the-minimum-game-score/description/

func maxScore(points []int, m int) int64 {
	n := len(points)
	if m < n {
		return 0
	}

	minP := int64(points[0])
	for i := 1; i < n; i++ {
		if int64(points[i]) < minP {
			minP = int64(points[i])
		}
	}

	m64 := int64(m)
	check := func(x int64) bool {
		var cnt, prev int64
		for i := 0; i < n; i++ {
			p := int64(points[i])
			need := (x + p - 1) / p
			remain := need - prev
			if remain >= 1 {
				prev = remain - 1
				cnt += 2*remain - 1
			} else if i != n-1 {
				prev = 0
				cnt++
			}
			if cnt > m64 {
				return false
			}
		}
		return true
	}

	var left int64 = 1
	right := minP * ((m64 + 1) / 2)
	for left <= right {
		mid := left + (right-left)/2
		if check(mid) {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return right
}
