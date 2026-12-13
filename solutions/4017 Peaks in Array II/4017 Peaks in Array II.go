// @desc see:https://leetcode.com/problems/peaks-in-array-ii/description/

import "math/bits"

func countOfPeaks(nums []int, queries [][]int) []int64 {
	n := len(nums)
	bit1 := make([]int, n+1)
	bit2 := make([]int64, n+1)
	maxPow := 0
	if n > 0 {
		maxPow = 1 << (bits.Len(uint(n)) - 1)
	}

	add1 := func(i, val int) {
		for x := i + 1; x <= n; x += x & -x {
			bit1[x] += val
		}
	}
	query1 := func(i int) int {
		total := 0
		for x := i + 1; x > 0; x -= x & -x {
			total += bit1[x]
		}
		return total
	}
	kth1 := func(k int) int {
		if k <= 0 {
			return -1
		}
		total := 0
		pos := 0
		for step := maxPow; step > 0; step >>= 1 {
			if pos+step <= n && total+bit1[pos+step] < k {
				total += bit1[pos+step]
				pos += step
			}
		}
		return pos
	}

	add2 := func(i int, val int64) {
		for x := i + 1; x <= n; x += x & -x {
			bit2[x] += val
		}
	}
	query2 := func(i int) int64 {
		var total int64
		for x := i + 1; x > 0; x -= x & -x {
			total += bit2[x]
		}
		return total
	}

	count := func(x int) int64 {
		return int64(x) * int64(x-1) / 2
	}

	lookup := make([]int, n)
	prev := -1
	for i := 1; i < n-1; i++ {
		if nums[i-1] < nums[i] && nums[i] > nums[i+1] {
			lookup[i] = 1
			add1(i, 1)
			if prev >= 0 {
				add2(prev, count(i-prev))
			}
			prev = i
		}
	}

	update := func(i int) {
		if i <= 0 || i >= n-1 {
			return
		}
		x := 0
		if nums[i-1] < nums[i] && nums[i] > nums[i+1] {
			x = 1
		}
		if lookup[i] == x {
			return
		}
		d := x - lookup[i]
		lookup[i] = x
		add1(i, d)
		j := kth1(query1(i - 1))
		if j >= 0 {
			add2(j, int64(d)*count(i-j))
		}
		k := kth1(query1(i) + 1)
		if k < n {
			add2(i, int64(d)*count(k-i))
		}
		if j >= 0 && k < n {
			add2(j, -int64(d)*count(k-j))
		}
	}

	result := make([]int64, 0)
	for _, q := range queries {
		if q[0] == 1 {
			l, r := q[1], q[2]
			base := query1(l)
			cnt := query1(r-1) - base
			if cnt <= 0 {
				result = append(result, 0)
				continue
			}
			left := kth1(base + 1)
			right := kth1(base + cnt)
			ans := count(r-l) - (count(left-l) + (query2(right-1) - query2(left-1)) + count(r-right))
			result = append(result, ans)
		} else {
			idx := q[1]
			nums[idx] = q[2]
			update(idx - 1)
			update(idx)
			update(idx + 1)
		}
	}
	return result
}
