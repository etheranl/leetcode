// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-modulo-alternating-ii/description/

import "math"

func minOperations(nums []int, k int) int64 {
	cnt0 := make([]int64, k)
	cnt1 := make([]int64, k)
	for i, v := range nums {
		if i&1 != 0 {
			cnt1[v%k]++
		} else {
			cnt0[v%k]++
		}
	}

	half := k / 2
	isOdd := (k & 1) != 0

	top2Dist := func(cnt []int64) (int64, int, int64) {
		var total, dist0 int64
		for i := 0; i < k; i++ {
			x := cnt[i]
			total += x
			d := i
			if k-i < d {
				d = k - i
			}
			dist0 += x * int64(d)
		}
		var c int64
		for i := 1; i <= half; i++ {
			c += cnt[i]
		}

		m1, id1 := dist0, 0
		var m2 int64 = math.MaxInt64
		prev := dist0
		for i := 1; i < k; i++ {
			midIdx := (i + half) % k
			cur := prev - c + (total - c)
			if isOdd {
				cur -= cnt[midIdx]
			}
			c += cnt[midIdx] - cnt[i]
			if cur < m1 {
				m2 = m1
				m1 = cur
				id1 = i
			} else if cur < m2 {
				m2 = cur
			}
			prev = cur
		}
		return m1, id1, m2
	}

	a1, ia1, a2 := top2Dist(cnt0)
	b1, ib1, b2 := top2Dist(cnt1)
	if ia1 != ib1 {
		return a1 + b1
	}
	if a1+b2 < a2+b1 {
		return a1 + b2
	}
	return a2 + b1
}
