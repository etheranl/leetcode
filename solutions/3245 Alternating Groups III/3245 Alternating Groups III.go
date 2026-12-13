// @desc see:https://leetcode.com/problems/alternating-groups-iii/description/

func numberOfAlternatingGroups(colors []int, queries [][]int) []int {
	n := len(colors)
	col := make([]int, n)
	copy(col, colors)

	bit1 := make([]int, n+1)
	bit2 := make([]int, n+1)
	setTree := make([]int, n+1)
	maxBit := 1
	for (maxBit << 1) <= n {
		maxBit <<= 1
	}

	bitAdd := func(tree []int, i, val int) {
		for i <= n {
			tree[i] += val
			i += i & -i
		}
	}

	bitSum := func(tree []int, i int) int {
		s := 0
		for i > 0 {
			s += tree[i]
			i -= i & -i
		}
		return s
	}

	kth := func(k int) int {
		idx := 0
		for b := maxBit; b > 0; b >>= 1 {
			next := idx + b
			if next <= n && setTree[next] < k {
				idx = next
				k -= setTree[next]
			}
		}
		return idx + 1
	}

	totalBreaks := 0
	update := func(i, d int) {
		if d == 1 {
			bitAdd(setTree, i+1, 1)
			totalBreaks++
			if totalBreaks == 1 {
				bitAdd(bit1, n, 1)
				bitAdd(bit2, n, n)
				return
			}
		}
		if totalBreaks != 1 {
			rank := bitSum(setTree, i+1)
			var prv, nxt int
			if rank == 1 {
				prv = kth(totalBreaks) - 1
			} else {
				prv = kth(rank-1) - 1
			}
			if rank == totalBreaks {
				nxt = kth(1) - 1
			} else {
				nxt = kth(rank+1) - 1
			}
			lOld := (nxt-prv+n-1)%n + 1
			l1 := (i - prv + n) % n
			l2 := (nxt - i + n) % n
			bitAdd(bit1, lOld, -d)
			bitAdd(bit2, lOld, -d*lOld)
			bitAdd(bit1, l1, d)
			bitAdd(bit2, l1, d*l1)
			bitAdd(bit1, l2, d)
			bitAdd(bit2, l2, d*l2)
		}
		if d == -1 {
			if totalBreaks == 1 {
				bitAdd(bit1, n, -1)
				bitAdd(bit2, n, -n)
			}
			bitAdd(setTree, i+1, -1)
			totalBreaks--
		}
	}

	for i := 0; i < n; i++ {
		if col[i] == col[(i+1)%n] {
			update(i, 1)
		}
	}

	var res []int
	for _, q := range queries {
		if q[0] == 1 {
			l := q[1]
			if totalBreaks == 0 {
				res = append(res, n)
			} else {
				cnt := bitSum(bit1, n) - bitSum(bit1, l-1)
				sum := bitSum(bit2, n) - bitSum(bit2, l-1)
				res = append(res, sum-(l-1)*cnt)
			}
		} else {
			i, c := q[1], q[2]
			if col[i] == c {
				continue
			}
			col[i] = c
			prev := (i - 1 + n) % n
			next := (i + 1) % n
			if col[i] == col[prev] {
				update(prev, 1)
			} else {
				update(prev, -1)
			}
			if col[i] == col[next] {
				update(i, 1)
			} else {
				update(i, -1)
			}
		}
	}
	return res
}
