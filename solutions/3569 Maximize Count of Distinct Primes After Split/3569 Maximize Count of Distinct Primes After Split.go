// @desc see:https://leetcode.com/problems/maximize-count-of-distinct-primes-after-split/description/

import "math/bits"

type idxHeap3569 struct {
	items []int
	isMax bool
}

func (h *idxHeap3569) less(i, j int) bool {
	if h.isMax {
		return h.items[i] > h.items[j]
	}
	return h.items[i] < h.items[j]
}

func (h *idxHeap3569) peek() int {
	return h.items[0]
}

func (h *idxHeap3569) push(v int) {
	h.items = append(h.items, v)
	i := len(h.items) - 1
	for i > 0 {
		p := (i - 1) >> 1
		if !h.less(i, p) {
			break
		}
		h.items[i], h.items[p] = h.items[p], h.items[i]
		i = p
	}
}

func (h *idxHeap3569) pop() int {
	top := h.items[0]
	last := h.items[len(h.items)-1]
	h.items = h.items[:len(h.items)-1]
	n := len(h.items)
	if n > 0 {
		h.items[0] = last
		i := 0
		for {
			l := 2*i + 1
			r := l + 1
			best := i
			if l < n && h.less(l, best) {
				best = l
			}
			if r < n && h.less(r, best) {
				best = r
			}
			if best == i {
				break
			}
			h.items[i], h.items[best] = h.items[best], h.items[i]
			i = best
		}
	}
	return top
}

func maximumCount(nums []int, queries [][]int) []int {
	n := len(nums)
	maxVal := 2
	for _, x := range nums {
		if x > maxVal {
			maxVal = x
		}
	}
	for _, q := range queries {
		if q[1] > maxVal {
			maxVal = q[1]
		}
	}

	isPrime := make([]bool, maxVal+1)
	for i := 2; i <= maxVal; i++ {
		isPrime[i] = true
	}
	for i := 2; i*i <= maxVal; i++ {
		if isPrime[i] {
			for j := i * i; j <= maxVal; j += i {
				isPrime[j] = false
			}
		}
	}

	N := n - 1
	base := 1
	if N > 1 {
		base = 1 << bits.Len(uint(N-1))
	}
	tree := make([]int, base*2)
	lazy := make([]int, base)

	apply := func(x, delta int) {
		tree[x] += delta
		if x < base {
			lazy[x] += delta
		}
	}

	pull := func(x int) {
		for x > 1 {
			x >>= 1
			mx := tree[x<<1]
			if tree[(x<<1)|1] > mx {
				mx = tree[(x<<1)|1]
			}
			tree[x] = mx + lazy[x]
		}
	}

	rangeAdd := func(l, r, delta int) {
		L, R := l+base, r+base
		L0, R0 := L, R
		for L <= R {
			if L&1 == 1 {
				apply(L, delta)
				L++
			}
			if R&1 == 0 {
				apply(R, delta)
				R--
			}
			L >>= 1
			R >>= 1
		}
		pull(L0)
		pull(R0)
	}

	a := append([]int(nil), nums...)
	cnt := make(map[int]int)
	minHeaps := make(map[int]*idxHeap3569)
	maxHeaps := make(map[int]*idxHeap3569)
	curL := make(map[int]int)
	curR := make(map[int]int)
	distinctPrimes := 0

	ensurePrime := func(p int) {
		if _, ok := minHeaps[p]; !ok {
			minHeaps[p] = &idxHeap3569{isMax: false}
			maxHeaps[p] = &idxHeap3569{isMax: true}
			cnt[p] = 0
			curL[p] = -1
			curR[p] = -1
		}
	}

	syncPrime := func(p int) {
		c := cnt[p]
		newL, newR := -1, -1
		if c >= 2 {
			minH := minHeaps[p]
			maxH := maxHeaps[p]
			for a[minH.peek()] != p {
				minH.pop()
			}
			for a[maxH.peek()] != p {
				maxH.pop()
			}
			newL = minH.peek()
			newR = maxH.peek()
		}
		oldL := curL[p]
		oldR := curR[p]
		if newL != oldL || newR != oldR {
			if oldL != -1 {
				rangeAdd(oldL, oldR-1, -1)
			}
			if newL != -1 {
				rangeAdd(newL, newR-1, 1)
			}
			curL[p] = newL
			curR[p] = newR
		}
	}

	for i := 0; i < n; i++ {
		x := a[i]
		if isPrime[x] {
			ensurePrime(x)
			c := cnt[x]
			if c == 0 {
				distinctPrimes++
			}
			cnt[x] = c + 1
			minHeaps[x].push(i)
			maxHeaps[x].push(i)
		}
	}
	for p := range cnt {
		syncPrime(p)
	}

	res := make([]int, len(queries))
	for i, q := range queries {
		idx, newVal := q[0], q[1]
		oldVal := a[idx]
		if oldVal != newVal {
			a[idx] = newVal
			if isPrime[oldVal] {
				c := cnt[oldVal] - 1
				cnt[oldVal] = c
				if c == 0 {
					distinctPrimes--
				}
				syncPrime(oldVal)
			}
			if isPrime[newVal] {
				ensurePrime(newVal)
				c := cnt[newVal]
				if c == 0 {
					distinctPrimes++
				}
				cnt[newVal] = c + 1
				minHeaps[newVal].push(idx)
				maxHeaps[newVal].push(idx)
				syncPrime(newVal)
			}
		}
		res[i] = distinctPrimes + tree[1]
	}
	return res
}
