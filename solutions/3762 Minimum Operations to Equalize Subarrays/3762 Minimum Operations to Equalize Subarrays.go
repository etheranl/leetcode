// @desc see:https://leetcode.com/problems/minimum-operations-to-equalize-subarrays/description/

import (
	"math/bits"
	"slices"
)

func minOperations(nums []int, k int, queries [][]int) []int64 {
	n := len(nums)
	prefix := make([]int, n+1)
	vals := make([]int, n)
	for i := 0; i < n; i++ {
		diff := 0
		if i > 0 && nums[i]%k != nums[i-1]%k {
			diff = 1
		}
		prefix[i+1] = prefix[i] + diff
		vals[i] = nums[i] / k
	}

	sorted := slices.Clone(vals)
	slices.Sort(sorted)
	uniq := make([]int, 0, n)
	for i := 0; i < n; i++ {
		if i == 0 || sorted[i] != sorted[i-1] {
			uniq = append(uniq, sorted[i])
		}
	}
	m := len(uniq)
	valToIdx := make(map[int]int, m)
	for i, v := range uniq {
		valToIdx[v] = i
	}

	depth := 2
	if m > 1 {
		depth = bits.Len(uint(m-1)) + 3
	}
	maxNodes := n*depth + 2
	leftChild := make([]int32, maxNodes)
	rightChild := make([]int32, maxNodes)
	cnt := make([]int32, maxNodes)
	total := make([]int64, maxNodes)
	roots := make([]int32, n+1)
	var nodeCnt int32 = 1

	copyNode := func(old int32) int32 {
		nc := nodeCnt
		nodeCnt++
		leftChild[nc] = leftChild[old]
		rightChild[nc] = rightChild[old]
		cnt[nc] = cnt[old]
		total[nc] = total[old]
		return nc
	}

	for i := 0; i < n; i++ {
		x := vals[i]
		targetIdx := valToIdx[x]
		root := copyNode(roots[i])
		roots[i+1] = root
		curr := root
		l, r := 0, m-1
		for l < r {
			cnt[curr]++
			total[curr] += int64(x)
			mid := (l + r) >> 1
			if targetIdx <= mid {
				nc := copyNode(leftChild[curr])
				leftChild[curr] = nc
				curr = nc
				r = mid
			} else {
				nc := copyNode(rightChild[curr])
				rightChild[curr] = nc
				curr = nc
				l = mid + 1
			}
		}
		cnt[curr]++
		total[curr] += int64(x)
	}

	query := func(ql, qr int) int64 {
		a := roots[ql]
		b := roots[qr+1]
		length := qr - ql + 1
		medCnt := (length >> 1) + 1
		leftCnt := 0
		var leftTotal int64
		l, r := 0, m-1
		for l < r {
			mid := (l + r) >> 1
			c := int(cnt[leftChild[b]] - cnt[leftChild[a]])
			if medCnt <= c {
				a = leftChild[a]
				b = leftChild[b]
				r = mid
			} else {
				medCnt -= c
				leftCnt += c
				leftTotal += total[leftChild[b]] - total[leftChild[a]]
				a = rightChild[a]
				b = rightChild[b]
				l = mid + 1
			}
		}
		med := int64(uniq[l])
		subTotal := total[roots[qr+1]] - total[roots[ql]]
		return (med*int64(leftCnt) - leftTotal) + ((subTotal - leftTotal) - med*int64(length-leftCnt))
	}

	ans := make([]int64, len(queries))
	for i, q := range queries {
		s, t := q[0], q[1]
		if prefix[t+1]-prefix[s+1] == 0 {
			ans[i] = query(s, t)
		} else {
			ans[i] = -1
		}
	}
	return ans
}
