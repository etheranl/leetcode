// @desc see:https://leetcode.com/problems/valid-k-unique-subarrays-ii/description/

import (
	"math/rand"
	"slices"
)

func validSubarrays(nums []int, k int, l0 int, r0 int, q int) []bool {
	n := len(nums)
	maxVal := slices.Max(nums)

	cnt := make([]int, maxVal+1)
	minLeft := func(targetK int) []int {
		clear(cnt)
		res := make([]int, n)
		for i := range res {
			res[i] = n
		}
		distinct := 0
		l := 0
		for r := 0; r < n; r++ {
			if cnt[nums[r]] == 0 {
				distinct++
			}
			cnt[nums[r]]++
			for distinct == targetK+1 {
				cnt[nums[l]]--
				if cnt[nums[l]] == 0 {
					distinct--
				}
				l++
			}
			if distinct == targetK {
				res[r] = l
			}
		}
		return res
	}

	left := minLeft(k)
	right := minLeft(k - 1)

	h := make([]uint64, maxVal+1)
	pref := make([]uint64, n+1)
	for i, v := range nums {
		if h[v] == 0 {
			h[v] = rand.Uint64() | 1
		}
		pref[i+1] = pref[i] ^ h[v]
	}

	ans := make([]bool, q)
	l, r := l0, r0
	for i := 0; i < q; i++ {
		ok := ((r-l+1)&1) == 0 &&
			pref[r+1] == pref[l] &&
			left[r] <= l &&
			l < right[r]
		ans[i] = ok
		var g int
		if ok {
			g = l + r
		} else {
			g = r - l
		}
		nl := (l ^ g) % n
		nr := (r ^ g) % n
		if nl > nr {
			l, r = nr, nl
		} else {
			l, r = nl, nr
		}
	}
	return ans
}
