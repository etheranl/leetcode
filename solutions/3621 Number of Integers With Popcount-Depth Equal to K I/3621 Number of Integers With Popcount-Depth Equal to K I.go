// @desc see:https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-i/description/

import (
	"math/bits"
	"strconv"
)

func popcountDepth(n int64, k int) int64 {
	if k == 0 {
		return 1
	}
	bin := strconv.FormatInt(n, 2)
	length := len(bin)
	if k == 1 {
		return int64(length - 1)
	}

	var ncr [65][65]int64
	for i := 0; i <= 64; i++ {
		for j := 0; j <= i; j++ {
			if j == 0 || j == i {
				ncr[i][j] = 1
			} else {
				ncr[i][j] = ncr[i-1][j] + ncr[i-1][j-1]
			}
		}
	}

	var depth [65]int
	for i := 2; i <= 64; i++ {
		depth[i] = depth[bits.OnesCount(uint(i))] + 1
	}

	count := func(c int) int64 {
		var res int64
		cnt := 0
		for i := 0; i < length; i++ {
			if bin[i] == '1' {
				rem := length - 1 - i
				need := c - cnt
				if need >= 0 && need <= rem {
					res += ncr[rem][need]
				}
				cnt++
			}
		}
		if cnt == c {
			res++
		}
		return res
	}

	var ans int64
	for c := 2; c <= length; c++ {
		if depth[c] == k-1 {
			ans += count(c)
		}
	}
	return ans
}
