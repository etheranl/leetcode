// @desc see:https://leetcode.com/problems/minimum-time-to-visit-all-houses/description/

func minTotalTime(forward []int, backward []int, queries []int) int64 {
	n := len(forward)
	pFwd := make([]int64, 2*n+1)
	pBwd := make([]int64, 2*n+1)
	for i := 0; i < 2*n; i++ {
		idx := i
		if idx >= n {
			idx -= n
		}
		pFwd[i+1] = pFwd[i] + int64(forward[idx])
		pBwd[i+1] = pBwd[i] + int64(backward[idx])
	}

	var ans int64
	prev := 0
	for _, q := range queries {
		if prev > q {
			ans += min(pFwd[q+n]-pFwd[prev], pBwd[prev+1]-pBwd[q+1])
		} else if prev < q {
			ans += min(pFwd[q]-pFwd[prev], pBwd[prev+n+1]-pBwd[q+1])
		}
		prev = q
	}
	return ans
}
