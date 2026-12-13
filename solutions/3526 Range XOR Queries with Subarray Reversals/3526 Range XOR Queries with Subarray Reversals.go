// @desc see:https://leetcode.com/problems/range-xor-queries-with-subarray-reversals/description/

func getResults(nums []int, queries [][]int) []int {
	n := len(nums)
	val := make([]int, n+1)
	xorSum := make([]int, n+1)
	prior := make([]int32, n+1)
	sz := make([]int, n+1)
	left := make([]int, n+1)
	right := make([]int, n+1)
	rev := make([]bool, n+1)

	seed := uint32(2463534242)
	nextRand := func() int32 {
		seed ^= seed << 13
		seed ^= seed >> 17
		seed ^= seed << 5
		return int32(seed)
	}

	pull := func(t int) {
		if t != 0 {
			sz[t] = 1 + sz[left[t]] + sz[right[t]]
			xorSum[t] = val[t] ^ xorSum[left[t]] ^ xorSum[right[t]]
		}
	}

	push := func(t int) {
		if t != 0 && rev[t] {
			rev[t] = false
			left[t], right[t] = right[t], left[t]
			if left[t] != 0 {
				rev[left[t]] = !rev[left[t]]
			}
			if right[t] != 0 {
				rev[right[t]] = !rev[right[t]]
			}
		}
	}

	heapify := func(t int) {
		for t != 0 {
			mx := t
			l := left[t]
			r := right[t]
			if l != 0 && prior[l] > prior[mx] {
				mx = l
			}
			if r != 0 && prior[r] > prior[mx] {
				mx = r
			}
			if mx == t {
				break
			}
			prior[t], prior[mx] = prior[mx], prior[t]
			t = mx
		}
	}

	var build func(lo, hi int) int
	build = func(lo, hi int) int {
		if lo > hi {
			return 0
		}
		mid := (lo + hi) >> 1
		id := mid + 1
		val[id] = nums[mid]
		xorSum[id] = nums[mid]
		prior[id] = nextRand()
		sz[id] = 1
		left[id] = build(lo, mid-1)
		right[id] = build(mid+1, hi)
		heapify(id)
		pull(id)
		return id
	}

	var merge func(a, b int) int
	merge = func(a, b int) int {
		if a == 0 {
			return b
		}
		if b == 0 {
			return a
		}
		if prior[a] > prior[b] {
			push(a)
			right[a] = merge(right[a], b)
			pull(a)
			return a
		}
		push(b)
		left[b] = merge(a, left[b])
		pull(b)
		return b
	}

	var split func(t, k int) (int, int)
	split = func(t, k int) (int, int) {
		if t == 0 {
			return 0, 0
		}
		push(t)
		ls := sz[left[t]]
		if k <= ls {
			a, b := split(left[t], k)
			left[t] = b
			pull(t)
			return a, t
		}
		a, b := split(right[t], k-ls-1)
		right[t] = a
		pull(t)
		return t, b
	}

	root := build(0, n-1)
	var res []int
	for _, q := range queries {
		if q[0] == 1 {
			t1, t23 := split(root, q[1])
			t2, t3 := split(t23, 1)
			val[t2] = q[2]
			pull(t2)
			root = merge(merge(t1, t2), t3)
		} else if q[0] == 2 {
			t1, t23 := split(root, q[1])
			t2, t3 := split(t23, q[2]-q[1]+1)
			res = append(res, xorSum[t2])
			root = merge(merge(t1, t2), t3)
		} else {
			t1, t23 := split(root, q[1])
			t2, t3 := split(t23, q[2]-q[1]+1)
			if t2 != 0 {
				rev[t2] = !rev[t2]
			}
			root = merge(merge(t1, t2), t3)
		}
	}
	return res
}
