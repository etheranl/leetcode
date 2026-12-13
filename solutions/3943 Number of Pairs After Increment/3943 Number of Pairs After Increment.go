// @desc see:https://leetcode.com/problems/number-of-pairs-after-increment/description/

import "math"

func numberOfPairs(nums1 []int, nums2 []int, queries [][]int) []int {
	cnt1Map := make(map[int]int)
	for _, v := range nums1 {
		cnt1Map[v]++
	}
	vals1 := make([]int64, 0, len(cnt1Map))
	freq1 := make([]int, 0, len(cnt1Map))
	for val, freq := range cnt1Map {
		vals1 = append(vals1, int64(val))
		freq1 = append(freq1, freq)
	}
	k1 := len(vals1)

	m := len(nums2)
	arr := make([]int64, m)
	for i, v := range nums2 {
		arr[i] = int64(v)
	}
	B := int(math.Sqrt(float64(k1*m))) + 1
	nb := (m + B - 1) / B
	cnt2 := make([]map[int64]int, nb)
	for i := 0; i < nb; i++ {
		mp := make(map[int64]int)
		start := i * B
		end := start + B
		if end > m {
			end = m
		}
		for j := start; j < end; j++ {
			mp[arr[j]]++
		}
		cnt2[i] = mp
	}
	lazy := make([]int64, nb)

	updateRange := func(mp map[int64]int, left, right int, val int64) {
		for i := left; i <= right; i++ {
			oldV := arr[i]
			c := mp[oldV] - 1
			if c == 0 {
				delete(mp, oldV)
			} else {
				mp[oldV] = c
			}
			newV := oldV + val
			arr[i] = newV
			mp[newV]++
		}
	}

	result := make([]int, 0)
	for _, q := range queries {
		if q[0] == 2 {
			tot := int64(q[1])
			total := 0
			for j := 0; j < k1; j++ {
				target := tot - vals1[j]
				c1 := freq1[j]
				for i := 0; i < nb; i++ {
					if c2, ok := cnt2[i][target-lazy[i]]; ok {
						total += c2 * c1
					}
				}
			}
			result = append(result, total)
		} else {
			x, y, val := q[1], q[2], int64(q[3])
			bx := x / B
			by := y / B
			if bx == by {
				updateRange(cnt2[bx], x, y, val)
			} else {
				updateRange(cnt2[bx], x, (bx+1)*B-1, val)
				for i := bx + 1; i < by; i++ {
					lazy[i] += val
				}
				updateRange(cnt2[by], by*B, y, val)
			}
		}
	}
	return result
}
