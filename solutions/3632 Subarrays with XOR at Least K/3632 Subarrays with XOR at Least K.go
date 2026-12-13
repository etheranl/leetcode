// @desc see:https://leetcode.com/problems/subarrays-with-xor-at-least-k/description/

import "math/bits"

func countXorSubarrays(nums []int, k int) int64 {
	n := len(nums)
	mx := max(k, 1)
	for _, v := range nums {
		if v > mx {
			mx = v
		}
	}
	bitLen := bits.Len(uint(mx))
	maxNodes := 1 + (n+1)*bitLen
	left := make([]int32, maxNodes)
	right := make([]int32, maxNodes)
	cnt := make([]int32, maxNodes)
	var nodeCount int32 = 1

	add := func(num int) {
		var curr int32
		for i := bitLen - 1; i >= 0; i-- {
			if ((num >> i) & 1) == 0 {
				if left[curr] == 0 {
					left[curr] = nodeCount
					nodeCount++
				}
				curr = left[curr]
			} else {
				if right[curr] == 0 {
					right[curr] = nodeCount
					nodeCount++
				}
				curr = right[curr]
			}
			cnt[curr]++
		}
	}

	query := func(prefix int) int64 {
		var res int64
		var curr int32
		reachedEnd := true
		for i := bitLen - 1; i >= 0; i-- {
			t := (k >> i) & 1
			x := (prefix >> i) & 1
			if t == 0 {
				var alt int32
				if (x ^ 1) == 0 {
					alt = left[curr]
				} else {
					alt = right[curr]
				}
				if alt != 0 {
					res += int64(cnt[alt])
				}
			}
			if (t ^ x) == 0 {
				curr = left[curr]
			} else {
				curr = right[curr]
			}
			if curr == 0 {
				reachedEnd = false
				break
			}
		}
		if reachedEnd {
			res += int64(cnt[curr])
		}
		return res
	}

	var result int64
	prefix := 0
	add(0)
	for _, v := range nums {
		prefix ^= v
		result += query(prefix)
		add(prefix)
	}
	return result
}
