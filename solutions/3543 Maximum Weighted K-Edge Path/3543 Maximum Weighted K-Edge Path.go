// @desc see:https://leetcode.com/problems/maximum-weighted-k-edge-path/description/

import "math/bits"

func maxWeight(n int, edges [][]int, k int, t int) int {
	if k >= n || t <= 0 {
		return -1
	}

	words := (t + 63) / 64
	remBits := t % 64
	topMask := ^uint64(0)
	if remBits != 0 {
		topMask = (uint64(1) << remBits) - 1
	}

	dp := make([]uint64, n*words)
	next := make([]uint64, n*words)
	for i := 0; i < n; i++ {
		dp[i*words] = 1
	}

	for step := 0; step < k; step++ {
		clear(next)
		any := false
		for _, e := range edges {
			u, v, w := e[0], e[1], e[2]
			if w >= t {
				continue
			}
			src := dp[u*words : (u+1)*words]
			dst := next[v*words : (v+1)*words]
			wordShift := w / 64
			bitShift := w % 64
			for j := wordShift; j < words; j++ {
				val := src[j-wordShift] << bitShift
				if bitShift != 0 && j-wordShift > 0 {
					val |= src[j-wordShift-1] >> (64 - bitShift)
				}
				if j == words-1 {
					val &= topMask
				}
				if val != 0 {
					dst[j] |= val
					any = true
				}
			}
		}
		if !any {
			return -1
		}
		dp, next = next, dp
	}

	all := make([]uint64, words)
	for i := 0; i < n; i++ {
		off := i * words
		for j := 0; j < words; j++ {
			all[j] |= dp[off+j]
		}
	}
	for j := words - 1; j >= 0; j-- {
		if all[j] != 0 {
			return j*64 + bits.Len64(all[j]) - 1
		}
	}
	return -1
}
