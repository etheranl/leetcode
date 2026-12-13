// @desc see:https://leetcode.com/problems/minimum-partition-score-ii/description/

import "math/bits"

func minPartitionScore(nums []int, k int) int64 {
	n := len(nums)
	prefix := make([]int64, n+1)
	for i := 0; i < n; i++ {
		prefix[i+1] = prefix[i] + int64(nums[i])
	}

	var mx int64
	totalSum := prefix[n]
	for i := 1; i < n; i++ {
		diff := prefix[i] * (totalSum - prefix[i])
		if diff > mx {
			mx = diff
		}
	}

	hm := make([]int64, n+1)
	hb := make([]int64, n+1)
	hc := make([]int, n+1)

	abs64 := func(v int64) uint64 {
		if v < 0 {
			return uint64(-v)
		}
		return uint64(v)
	}

	mul128Less := func(a, b, c, d int64) bool {
		s1 := 0
		if a != 0 && b != 0 {
			if (a < 0) != (b < 0) {
				s1 = -1
			} else {
				s1 = 1
			}
		}
		s2 := 0
		if c != 0 && d != 0 {
			if (c < 0) != (d < 0) {
				s2 = -1
			} else {
				s2 = 1
			}
		}
		if s1 != s2 {
			return s1 < s2
		}
		if s1 == 0 {
			return false
		}
		hi1, lo1 := bits.Mul64(abs64(a), abs64(b))
		hi2, lo2 := bits.Mul64(abs64(c), abs64(d))
		if s1 > 0 {
			return hi1 < hi2 || (hi1 == hi2 && lo1 < lo2)
		}
		return hi1 > hi2 || (hi1 == hi2 && lo1 > lo2)
	}

	keepMiddle := func(i1, i2 int, m3, b3 int64) bool {
		return mul128Less(hb[i2]-hb[i1], hm[i2]-m3, b3-hb[i2], hm[i1]-hm[i2])
	}

	tri := func(x int64) int64 {
		if x&1 == 0 {
			return (x / 2) * (x + 1)
		}
		return x * ((x + 1) / 2)
	}

	evaluate := func(lambda int64) (int64, int) {
		head, tail := 0, 1
		hm[0] = 0
		hb[0] = 0
		hc[0] = 0
		var dp int64
		cnt := 0
		for i := 0; i < n; i++ {
			x := prefix[i+1]
			for tail-head >= 2 && hm[head]*x+hb[head] > hm[head+1]*x+hb[head+1] {
				head++
			}
			dp = hm[head]*x + hb[head] + tri(x) + lambda
			cnt = hc[head] + 1
			m3 := -x
			b3 := dp + tri(x-1)
			for tail-head >= 2 && !keepMiddle(tail-2, tail-1, m3, b3) {
				tail--
			}
			hm[tail] = m3
			hb[tail] = b3
			hc[tail] = cnt
			tail++
		}
		return dp, cnt
	}

	var left, right int64 = 0, mx
	for left <= right {
		mid := left + (right-left)/2
		if _, cnt := evaluate(mid); cnt <= k {
			right = mid - 1
		} else {
			left = mid + 1
		}
	}
	ans, _ := evaluate(left)
	return ans - int64(k)*left
}
